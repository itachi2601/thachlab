# Clip: tn-l10-ctbdd-02 - Hai xe canh nhau cung phanh, cung gia toc: quang phanh khi toc do gap doi (vi_du, mo phong; 2/12/2026)
# So lieu tu content/thi-nghiem/tn-l10-ctbdd-02.json:
#   tham_so a = 5 m/s2 (mac dinh), v0 5-30 m/s ; mo_hinh d = v0^2/(2a), t = v0/a.
#   Xe A: hang 54 km/h = 15 m/s -> d = 22,5 m, t = 3,0 s (so_lieu_mau).
#   Xe B: 108 km/h = 30 m/s (= tham_so v0 max) -> d = 90 m, t = 6 s (tu suy tu mo_hinh, ghi so_lieu_mau.ghi_chu).
# Du doan v3 (kiem-v2: de khong neu 22,5 m): A phanh mot doan thi dung; luc A vua dung (giay 3), B con truot them bao xa?
#   Dap an: 22,5 m (B luc do 15 m/s = toc do dau cua A -> phan con lai la tam giac so 3 = tam giac A). B da di 67,5 m.
#   "Gap 4" da duoc bai day truoc (tl54-q1, claim, cong thuc) nen chi lam RUT RA, khong lam dap an.
# Dap an: hinh tam giac v-t: phan B sau giay 3 = tam giac A; dem 4 tam giac -> tong gap 4 (goi_y_mo_phong.diem_nhan).
# Bay = hien_tuong_hay_sai[1] (quen doi km/h): thay 108 -> ~1166 m (vo li) ; doi 30 m/s -> 90 m.
# Chot (ca tu suy, ghi_chu kho): xe A 54 km/h tren duong uot, gia toc phanh 2,5 m/s2 (tham_so a 2-8) -> d = 45 m (gap 2
#   so voi 22,5 m). Buoc chua chieu: gia toc phanh giam mot nua -> quang phanh gap doi. 45 khong hien tren man.
from engine import *

A_PH = 5.0
CARS = [dict(n="A", kmh=54, v=15.0, d=22.5, t=3.0, c=BLUE), dict(n="B", kmh=108, v=30.0, d=90.0, t=6.0, c=ORANGE)]
for _c in CARS:   # doi chieu mo hinh kho
    assert abs(_c["v"] * 3.6 - _c["kmh"]) < 1e-9 and abs(_c["v"] ** 2 / (2 * A_PH) - _c["d"]) < 1e-9 and abs(_c["v"] / A_PH - _c["t"]) < 1e-9
assert abs(15.0 ** 2 / (2 * 2.5) - 45.0) < 1e-9 and abs(108 ** 2 / 10 - 1166.4) < 1e-9
NOTE = (60, 64, 84); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); DBLUE = (29, 78, 216); EMPTY = (148, 140, 128)
ROAD = (88, 94, 110); LBLUE = (191, 219, 254); LORANGE = (254, 215, 170)
def vn(x, n=1): return f"{x:.{n}f}".replace(".", ",")

def pill(d, cx, cy, s, fill, alpha=1.0, size=58):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(fill, alpha), r=38)
    text(d, (cx, cy), s, size, WHITE, alpha=alpha)

def bar(d, y, t, t0, t1, col, a=1.0, x0=110, x1=970):
    p = clamp((t - t0) / (t1 - t0))
    card(d, (x0, y, x1, y + 72), fill=A(WHITE, a), outline=A(EMPTY, a), r=30, w=4)
    xr = x0 + (x1 - x0) * (1 - p)
    if xr - x0 > 40: card(d, (x0, y, xr, y + 72), fill=A(col, a), r=30)

# ---------------- duong nhin tu tren ----------------
def X(m): return 150 + m * 8.6                     # 0 m = vach phanh, 100 m -> x 1010
LANE = (430, 590)
def road(d, off=(0, 0), a=1.0, marks=True):
    d.rectangle([40, 340, 1040, 680], fill=A(ROAD, a))
    for y in (510,):
        for k in range(-1, 12):
            x = 40 + (k * 100 - off[0]) % 1100 - 50
            d.line([(x, y), (x + 50, y)], fill=A(WHITE, a), width=6)
    d.line([(X(0), 345), (X(0), 675)], fill=A(RED, a), width=8)
    if marks:
        for m in range(0, 101, 20):
            d.line([(X(m), 680), (X(m), 700)], fill=A(NAVY, a), width=4)
            text(d, (X(m), 735), str(m), 55, INK, alpha=a)
        text(d, (1030, 800), "quãng đường (m)", 55, NOTE, anchor="rm", alpha=a)

def car(d, xf, y, col, lab, a=1.0):
    """o to nhin tu tren, dau xe o x = xf."""
    d.rounded_rectangle([xf - 110, y - 40, xf, y + 40], radius=18, fill=A(col, a), outline=A(NAVY, a), width=3)
    d.rounded_rectangle([xf - 42, y - 30, xf - 18, y + 30], radius=8, fill=A((220, 235, 250), a))
    for wx in (xf - 92, xf - 30):
        for wy in (y - 46, y + 40):
            d.rectangle([wx, wy, wx + 22, wy + 6], fill=A(NAVY, a))
    text(d, (xf - 66, y), lab, 56, WHITE, alpha=a)

def pos(c, ts):
    tt = clamp(ts, 0, c["t"]); return c["v"] * tt - A_PH * tt * tt / 2

# ---------------- canh 1: du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    road(d, off=(0, 0), marks=False)
    for c, y in zip(CARS, LANE):
        car(d, X(0) - 20, y, c["c"], c["n"])
    # vach lan chay theo toc do tung xe (xe dung yen trong khung, duong troi)
    for c, y in zip(CARS, LANE):
        off = c["v"] * 38 * t; ye = 352 if c["n"] == "A" else 668      # vach mep duong troi theo toc do
        for k in range(12):
            x = 40 + (k * 120 - off) % 1000
            d.line([(x, ye), (x + 50, ye)], fill=(250, 204, 21), width=6)
    text(d, (X(0) + 20, LANE[0]), "54 km/h", 60, WHITE, anchor="lm")
    text(d, (X(0) + 20, LANE[1]), "108 km/h", 60, WHITE, anchor="lm")
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 840 + (1 - a) * 30
    card(d, (40, y0, 1040, y0 + 660), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, W / 2, y0 + 62, "DỰ ĐOÁN", PURPLE, a)
    for j, s1 in enumerate(("A phanh một đoạn thì dừng.", "Lúc A vừa dừng, B còn", "trượt thêm bao xa?")):
        text(d, (W / 2, y0 + 180 + j * 90), s1, 60, INK, alpha=a)
    bar(d, y0 + 520, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: tien hanh ----------------
GX0, GY0, PXT, PXV = 200, 1500, 120.0, 15.0        # t 0-7 s, v 0-30 m/s
def GX(ts): return GX0 + ts * PXT
def GY(v): return GY0 - v * PXV

def axes(d, a=1.0):
    d.line([(GX0, GY0), (GX(7), GY0)], fill=A(NAVY, a), width=4)
    d.line([(GX0, GY0), (GX0, GY(32))], fill=A(NAVY, a), width=4)
    for v in (0, 15, 30):
        d.line([(GX0 - 10, GY(v)), (GX0, GY(v))], fill=A(NAVY, a), width=3)
        text(d, (GX0 - 18, GY(v)), str(v), 55, INK, anchor="rm", alpha=a)
    for ts in (3, 6):
        d.line([(GX(ts), GY0), (GX(ts), GY0 + 10)], fill=A(NAVY, a), width=3)
        text(d, (GX(ts), GY0 + 45), str(ts), 55, INK, alpha=a)
    text(d, (GX0 + 20, GY(32) - 10), "v (m/s)", 56, INK, anchor="lm", alpha=a)
    text(d, (GX(7) + 40, GY0 + 45), "t (s)", 56, INK, anchor="rm", alpha=a)

def vline(d, c, ts, a=1.0):
    tt = clamp(ts, 0, c["t"])
    if tt > 0: d.line([(GX(0), GY(c["v"])), (GX(tt), GY(c["v"] - A_PH * tt))], fill=A(c["c"], a), width=8)

T_BR = 1.0; K_T = 1.1                               # bat dau phanh o giay 1 cua canh ; 1 s mo phong = 1,3 s video
def sim(t): return clamp((t - T_BR) / K_T, 0, 7)

def s_do(img, d, t, sc):
    ts = sim(t)
    road(d)
    for c, y in zip(CARS, LANE):
        car(d, X(pos(c, ts)), y, c["c"], c["n"])
    card(d, (640, 840, 1020, 940), fill=WHITE, outline=NAVY, w=4)
    text(d, (830, 890), f"t = {vn(min(ts, 6.0))} s", 60, INK)
    text(d, (60, 890), "gia tốc phanh 5 m/s²", 56, NOTE, anchor="lm")
    axes(d); legend(d)
    for c in CARS: vline(d, c, ts)
    for c, y in zip(CARS, LANE):
        if ts >= c["t"]:
            k = appear(t, T_BR + c["t"] * K_T, 0.4)
            lab = "22,5 m" if c["n"] == "A" else "90 m"; lw = tw(d, lab, F(56)) + 30
            xl = X(c["d"]) + 18 if c["n"] == "A" else X(c["d"]) - 128 - lw
            card(d, (xl, y - 36, xl + lw, y + 36), fill=A(WHITE, k), outline=A(c["c"], k), r=18, w=4)
            text(d, (xl + 15, y), lab, 56, DBLUE if c["n"] == "A" else DORANGE, anchor="lm", alpha=k)

def legend(d, a=1.0):
    text(d, (1030, 1075), "A: 54 km/h = 15 m/s", 55, DBLUE, anchor="rm", alpha=a)
    text(d, (1030, 1145), "B: 108 km/h = 30 m/s", 55, DORANGE, anchor="rm", alpha=a)

def brace(d, m0, m1, y, col, lab, a=1.0, below=False):
    """doan danh dau tren lan xe tu m0 toi m1 (m) + nhan."""
    x0, x1 = X(m0), X(m1)
    d.line([(x0, y), (x1, y)], fill=A(col, a), width=6)
    for x in (x0, x1): d.line([(x, y - 16), (x, y + 16)], fill=A(col, a), width=6)
    lw = tw(d, lab, F(56)) + 30; xm = (x0 + x1) / 2
    yl = y + 51 if below else y - 51
    card(d, (xm - lw / 2, yl - 29, xm + lw / 2, yl + 29), fill=A(WHITE, a), outline=A(col, a), r=16, w=4)
    text(d, (xm, yl), lab, 55, col, alpha=a)

# ---------------- canh 3: dap an + rut ra ----------------
def tri(d, pts, fill, a):
    d.polygon([(GX(p[0]), GY(p[1])) for p in pts], fill=A(fill, a))

def dashed(d, p, q, col, w=5, on=16, off=10):
    (x0, y0), (x1, y1) = (GX(p[0]), GY(p[1])), (GX(q[0]), GY(q[1])); L = math.hypot(x1 - x0, y1 - y0); s = 0
    while s < L:
        e = min(L, s + on); d.line([(x0 + (x1 - x0) * s / L, y0 + (y1 - y0) * s / L), (x0 + (x1 - x0) * e / L, y0 + (y1 - y0) * e / L)], fill=col, width=w); s += on + off

def s_dapan(img, d, t, sc):
    M = sc["M"]; ka = appear(t, -0.5, 0.4)
    card(d, (60, 212, 1020, 312), fill=A((220, 252, 231), ka), outline=A(GREEN, ka), w=5)
    text(d, (W / 2, 262), "ĐÁP ÁN · Bằng quãng phanh A", 60, DGREEN, alpha=ka)
    road(d, a=1.0, marks=False)
    # khoanh khac A vua dung (giay 3): A o 22,5 m, B o 67,5 m ; B mo dan toi cho dung
    car(d, X(22.5), LANE[0], BLUE, "A")
    kb = appear(t, 0.6, 0.5)
    car(d, X(67.5 + 22.5 * kb), LANE[1], ORANGE, "B")
    kq = appear(t, 1.25, 0.4)                        # so 22,5 m chi hien SAU khi B dung (kb = 1 o 1,1 s)
    brace(d, 67.5, 90, LANE[1] - 52, DORANGE, "22,5 m", kq)
    brace(d, 0, 22.5, 705, DBLUE, "22,5 m", kq, below=True)
    axes(d)
    sw = 3 * ease((t - 0.6) / 1.4)                   # to phan B sau giay 3 (tam giac 3)
    if sw > 0.02: tri(d, [(3, 0), (3, 15), (3 + sw, 15 - 5 * sw), (3 + sw, 0)], LORANGE, 1.0)
    kc = appear(t, M[1], 0.5)
    tri(d, [(0, 0), (0, 15), (3, 0)], (147, 197, 253), kc)
    kn = appear(t, M[2], 0.5)
    if kn > 0:
        tri(d, [(0, 15), (0, 30), (3, 15)], LORANGE, kn); tri(d, [(0, 15), (3, 15), (3, 0)], LORANGE, kn)
        tri(d, [(0, 0), (0, 15), (3, 0)], (147, 197, 253), 1.0)
        for p, q in (((0, 15), (3, 15)), ((3, 15), (3, 0))):
            dashed(d, p, q, A(DORANGE, kn))
        for n, (cx, cy) in enumerate(((1, 5), (1, 20), (4, 5), (2, 10))):
            text(d, (GX(cx), GY(cy)), str(n + 1), 58, DORANGE if n else DBLUE, alpha=kn)
    for c in CARS: vline(d, c, 7)
    text(d, (1030, 1075), "diện tích = quãng đường", 55, NOTE, anchor="rm", alpha=ka)
    if kn > 0:
        card(d, (40, 820, 1040, 950), fill=A(WHITE, kn), outline=A(GREEN, kn), w=6)
        text(d, (W / 2, 885), "RÚT RA · Tốc độ gấp 2: quãng gấp 4", 56, DGREEN, alpha=kn)

# ---------------- canh 4: bay + chua noi duoc ----------------
def s_bay(img, d, t, sc):
    M = sc["M"]
    k3 = appear(t, M[3] - 0.1, 0.45); a1 = 1 - k3
    road(d, marks=False, a=1.0)
    car(d, X(90), LANE[1], ORANGE, "B")
    k0 = appear(t, 0.2, 0.4)
    text(d, (X(0) + 20, LANE[1]), "108 km/h", 60, WHITE, anchor="lm", alpha=k0)
    if a1 > 0:
        ka = k0 * a1
        for x0, x1, col in ((40, 530, RED), (550, 1040, GREEN)):
            card(d, (x0, 860, x1, 1400), fill=A(WHITE, ka), outline=A(col, ka), w=6)
        text(d, (285, 940), "thay v₀ = 108", 58, INK, alpha=ka)
        text(d, (795, 940), "đổi v₀ = 30 m/s", 58, INK, alpha=ka)
        kx = appear(t, M[1], 0.4) * a1
        text(d, (285, 1100), "≈ 1166 m", 66, RED, alpha=kx)
        text(d, (285, 1240), "✗ hơn 1 km?!", 60, RED, alpha=kx)
        kv = appear(t, M[2], 0.45) * a1
        text(d, (795, 1100), "90 m", 66, DGREEN, alpha=kv)
        text(d, (795, 1240), "✓ khớp hình", 60, DGREEN, alpha=kv)
    if k3 > 0:
        card(d, (40, 860, 1040, 1400), fill=A(WHITE, k3), outline=A(NAVY, k3), w=6)
        pill(d, W / 2, 940, "CHƯA NÓI ĐƯỢC", NAVY, k3)
        text(d, (W / 2, 1080), "Chưa tính lúc người lái phản xạ.", 58, INK, alpha=k3)
        text(d, (W / 2, 1190), "Gia tốc 5 m/s²: giả định.", 58, INK, alpha=k3)

# ---------------- canh 5: thu nghi ----------------
def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    road(d, off=(0, 0), marks=False, a=k)
    car(d, X(0) - 20, LANE[0], BLUE, "A", a=k)
    text(d, (W / 2, LANE[1]), "đường ướt", 60, WHITE, alpha=k)
    for i in range(26):                                # mua roi cheo
        x = 60 + (i * 197) % 960; y = 350 + (i * 89 + 900 * t) % 320
        d.line([(x, y), (x - 14, y + 44)], fill=A((200, 225, 255), k), width=5)
    card(d, (40, 760, 1040, 1520), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, W / 2, 830, "THỬ NGHĨ", ORANGE, k)
    for j, s1 in enumerate(("Xe A, 54 km/h, đường ướt:", "gia tốc phanh chỉ 2,5 m/s².", "Quãng phanh so với 22,5 m?")):
        text(d, (W / 2, 950 + j * 88), s1, 60, INK, alpha=k)
    kg = appear(t, 2.7, 0.45) * k
    if kg > 0:
        card(d, (110, 1200, 970, 1310), fill=A((255, 247, 237), kg), r=24)
        text(d, (W / 2, 1255), "Đường khô: 5 m/s²", 56, DORANGE, alpha=kg)
    bar(d, 1380, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding"),
            (do["t0"] + T_BR, "tap")] + [(do["t0"] + T_BR + c["t"] * K_T, "tap") for c in CARS] + [
            (da["t0"] + 0.1, "ding"), (da["t0"] + da["M"][2], "tap"),
            (b["t0"] + b["M"][1], "buzz"), (b["t0"] + b["M"][2], "ding"), (b["t0"] + b["M"][3] - 0.1, "tap"), (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-ctbdd-02", header="VẬT LÍ 10 · MÔ PHỎNG", cues=_cues,
    footer="Chuyển động thẳng biến đổi đều · thachlab.id.vn", scenes=[
 dict(key="hook", title="Hai xe, hai tốc độ", draw=s_hook, tail=0.2, caps=[
   ("Tới vạch đỏ thì phanh.", 2.9),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Cùng phanh ở vạch đỏ", draw=s_do, tail=0.3, caps=[
   ("Cùng lúc đạp phanh.", 3.7),
   ("A dừng trước, B còn trượt.", 3.4),
   ("B dừng hẳn.", 2.5)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("Phần B trượt thêm.", 2.8),
   ("Bằng tam giác A.", 3.0),
   ("Cả quãng B: 4 phần.", 3.4)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Quên đổi đơn vị?", 2.8),
   ("Ra hơn 1 km.", 2.5),
   ("Đổi ra m/s trước.", 3.4),
   ("Chưa nói được.", 3.0)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.4, caps=[
   ("Dừng lại, tự trả lời.", 7.0)]),
])
