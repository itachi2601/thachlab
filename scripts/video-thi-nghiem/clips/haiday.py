# Clip: tn-l10-tonghopluc-03 (dung chung tn-l10-thuchanhthl-03) - Vat treo bang hai day co luc ke, mo rong goc giua hai day
# (nhom B vi_du, 2/12/2026; mo phong dung hinh thay quay dien thoai, ngoai le T11 thay da duyet).
# So lieu: kho tn-l10-thuchanhthl-03 (P = 2,0 N, luc ke 5 N): alpha 90 -> 1,41 N ; 150 -> 3,86 N (so_lieu_mau).
#   alpha 30 -> 1,04 N: tu suy tu mo_hinh T = P/(2cos(alpha/2)) (= 10,4 N / 10 cua kho tonghopluc-03 hang 30 do).
#   Khong chieu 60 do (lo dap so Bai 2 bai 58: 20 N, 60 do -> 11,5 N) va 120 do (trung du doan clip thuchanhthl1: bang 2,0 N).
# v2 (gop y cong B): Du doan dinh luong o 150 do (quiz Mo bai bai 67 da loai "nho hon/bang P/2" nen ca 90 do cu doan duoc):
#   moi luc ke chi gan 2 N, 4 N hay 8 N? -> gan 4 N (3,86 N). 2 N = "T = P", 8 N = "cong hai luc kế = P x 4".
# Bay: o 90 do cong so "1,41 + 1,41 ≠ vat 2,0 N" (v3: khong hien tong 2,82 - tranh trung 2,83 N Cau 6 bai 67) -> phai cong vecto: hinh thoi vuong, duong cheo 2,0 N.
# Chot (tu suy, ghi ghi_chu hai kho; khong dung hang 150 do vi bang bai 67 co cot 193 %): goc 90 do, vat 0,3 kg (3,0 N)
#   -> moi luc ke 2,12 N (T ti le P). Nhieu 1,5 N (P/2), 3,0 N (T = P), 1,41 N (giu nguyen). So 2,12 khong hien.
# Vat ghi "0,2 kg (2,0 N)" (bai 58 noi den 2,0 kg -> tranh lan kg/N).
from engine import *

DRED = (185, 28, 28); NOTE = (60, 64, 84); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); EMPTY = (148, 140, 128)
BRASS = (196, 150, 70); BRASS_D = (140, 100, 40); PAPER = (250, 250, 245); WOOD = (150, 105, 60)
P = 2.0
LAN = [(30, 1.04), (90, 1.41), (150, 3.86)]          # (alpha, so chi moi luc ke)
DD = 150                                              # goc o canh Du doan
CHOT_P, CHOT_A = 3.0, 90                              # vat, goc o cau chot
_GK = "/System/Library/Fonts/Supplemental/Times New Roman Bold Italic.ttf"; _gc = {}
def FG(size):
    size = int(size)
    if size not in _gc: _gc[size] = ImageFont.truetype(_GK, size)
    return _gc[size]
def atext(d, xy, s, size, color=INK, alpha=1.0, anchor="m"):
    runs = [(p, FG(size * 1.12) if p == "α" else F(size)) for p in re.split(r"(α)", s) if p]
    wsum = sum(tw(d, p, f) for p, f in runs)
    x = xy[0] - (wsum / 2 if anchor == "m" else (wsum if anchor == "r" else 0))
    for p, f in runs: dtext(d, (x, xy[1]), p, f, color, alpha, "lm"); x += tw(d, p, f)
def vn(x, nd=1): return f"{x:.{nd}f}".replace(".", ",")
def tmodel(p, a): return p / (2 * math.cos(math.radians(a / 2)))

def _kiem_so():
    import json
    kd = os.path.join(HERE, "..", "..", "content", "thi-nghiem")
    k = json.load(open(os.path.join(kd, "tn-l10-thuchanhthl-03.json")))
    k2 = json.load(open(os.path.join(kd, "tn-l10-tonghopluc-03.json")))
    hang = {h[0]: h[1] for h in k["so_lieu_mau"]["hang"]}
    assert hang[90] == 1.41 and hang[150] == 3.86 and "P = 2,0 N" in k["so_lieu_mau"]["ghi_chu"]
    h2 = {h[0]: h[1] for h in k2["so_lieu_mau"]["hang"]}
    assert abs(h2[30] / 10 - 1.04) < 1e-9                                           # 30 do: tu suy, khop kho tonghopluc-03 / 10
    for a, t in LAN: assert abs(round(tmodel(P, a), 2) - t) < 1e-9, (a, t)
    ts = {p["ky_hieu"]: p for p in k["tham_so"]}
    assert ts["alpha"]["min"] <= 30 and LAN[-1][0] <= ts["alpha"]["max"] and ts["P"]["min"] <= CHOT_P <= ts["P"]["max"]
    assert "Hai dây giống nhau + hai lực kế 5 N" in [x["ten"] for x in k["dung_cu"]] and max(t for _, t in LAN) < 5
    assert abs(tmodel(P, DD) - 4) < abs(tmodel(P, DD) - 2) and abs(tmodel(P, DD) - 4) < abs(tmodel(P, DD) - 8)   # du doan: gan 4 N
    assert abs(round(tmodel(CHOT_P, CHOT_A), 2) - 2.12) < 1e-9 and ts["P"]["min"] <= CHOT_P <= ts["P"]["max"]     # chot
    assert abs(round(2 * 1.41, 2) - 2.82) < 1e-9 and abs(2 * 1.41 * math.cos(math.radians(45)) - 2.0) < 0.01     # bay
_kiem_so()

# ---------------- gia treo: thanh ngang, hai moc doi duoc, hai day + luc ke, nut O, vat ----------------
BY, LD = 300, 480          # y thanh ngang ; do dai tu nut O toi moc tren thanh (khong doi khi doi goc)
def geo(a):
    h = math.radians(a / 2); return (540, BY + LD * math.cos(h)), LD * math.sin(h)

def meter_on(d, o, beta, side, f, alpha=1.0):
    u = (side * math.sin(math.radians(beta)), -math.cos(math.radians(beta))); nv = (u[1], -u[0])
    Q = lambda s, h: (o[0] + u[0] * s + nv[0] * h, o[1] + u[1] * s + nv[1] * h)
    d.line([o, Q(140, 0)], fill=A(NAVY, alpha), width=4)
    se = luc_ke(d, Q, 140, 155, 405, 5.0, f, nho=0.2, so=(0, 2, 4), hw=34, ben=1 if side < 0 else -1, alpha=alpha, co=55)
    d.line([Q(se, 0), Q(LD, 0)], fill=A(NAVY, alpha), width=4)
    p = Q(LD, 0); dot(d, p[0], p[1], 14, A((90, 95, 110), alpha), A(WHITE, alpha))

def bar(d, alpha=1.0):
    d.rounded_rectangle([40, BY - 22, 1040, BY - 2], radius=8, fill=A(WOOD, alpha))

def weight(d, o, pl, alpha=1.0, an=False):
    x, y = o
    d.line([(x, y), (x, y + 34)], fill=A(NAVY, alpha), width=4)
    d.rounded_rectangle([x - 58, y + 34, x + 58, y + 124], radius=12, fill=A(BRASS, alpha), outline=A(BRASS_D, alpha), width=3)
    if y < 600: text(d, (x, y + 168), pl, 55, INK, alpha=alpha)          # day gan nam ngang: nhan duoi vat
    else: text(d, (x - 82, y + 80), pl, 55, INK, anchor="rm", alpha=alpha)

def rig(d, a, f, pl="0,2 kg (2,0 N)", alpha=1.0):
    o, off = geo(a); bar(d, alpha)
    meter_on(d, o, a / 2, -1, f, alpha); meter_on(d, o, a / 2, 1, f, alpha)
    weight(d, o, pl, alpha)
    r = 70; d.arc([o[0] - r, o[1] - r, o[0] + r, o[1] + r], -90 - a / 2, -90 + a / 2, fill=A(ORANGE, alpha), width=6)
    dot(d, o[0], o[1], 12, A(NAVY, alpha), A(WHITE, alpha))
    return o

def chip(d, box, s, col, a=1.0, size=55):
    card(d, box, fill=A(WHITE, a), outline=A(col, a), r=24, w=4)
    atext(d, ((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), s, size, col, alpha=a)

def chips(d, a, f, a_show=True):
    chip(d, (40, 950, 520, 1050), f"α = {a:g}°" if a_show else "α = ···", DORANGE)
    chip(d, (560, 950, 1040, 1050), "mỗi lực kế " + ("?" if f is None else vn(f, 2) + " N"), RED)

def table(d, n, y=1090, hl=-1):
    card(d, (40, y, 1040, y + 330), fill=WHITE, outline=NAVY, w=4)
    atext(d, (260, y + 48), "góc α", 55, DORANGE); text(d, (720, y + 48), "mỗi lực kế", 55, RED)
    d.line([(60, y + 90), (1020, y + 90)], fill=LIGHT, width=4)
    for i in range(n):
        a, f = LAN[i]; yy = y + 132 + i * 66
        if i == hl: d.rounded_rectangle([55, yy - 31, 1025, yy + 31], radius=14, fill=(255, 237, 213))
        text(d, (260, yy), f"{a}°", 55, DORANGE); text(d, (720, yy), vn(f, 2) + " N", 55, RED)

def pill(d, cx, cy, s, fill, alpha=1.0, size=58):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(fill, alpha), r=38)
    text(d, (cx, cy), s, size, WHITE, alpha=alpha)

def bar_dem(d, y, t, t0, t1, col, a=1.0):
    """Thanh dem lien (khong chia cham), 70 px, rut dan tu phai sang trai."""
    x0, x1 = 150, 930; n = max(1, round(t1 - t0)); q = clamp((t - t0) / (t1 - t0)) * n
    p = (math.floor(q) + ease((q - math.floor(q)) / 0.2)) / n          # rut tung nac moi giay (de mat thay thanh dang chay)
    card(d, (x0, y, x1, y + 70), fill=A(WHITE, a), outline=A(EMPTY, a), r=22, w=4)
    xe = lerp(x1, x0, clamp(p))
    if xe - x0 > 30: card(d, (x0 + 6, y + 6, xe - 6, y + 64), fill=A(col, a), r=18)

# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]; o = rig(d, DD, None)
    chips(d, DD, None)
    k = appear(t, M[1] - 0.2, 0.5)
    if k <= 0: return
    y0 = 1085 + (1 - k) * 30
    card(d, (40, y0, 1040, y0 + 500), fill=A(WHITE, k), outline=A(PURPLE, k), w=6)
    pill(d, W / 2, y0 + 70, "DỰ ĐOÁN", PURPLE, k)
    for j, s1 in enumerate(("Góc giữa hai dây 150°.", "Mỗi lực kế chỉ gần", "2 N, 4 N hay 8 N?")):
        text(d, (W / 2, y0 + 165 + j * 75), s1, 58, INK, alpha=k)
    bar_dem(d, y0 + 400, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, k)

# ---------------- canh 2: Tien hanh ----------------
TS = [0.4, 3.8, 7.2]       # moi lan: doi moc (MOVE), cho vat dung yen (SETTLE), roi hien so
MOVE, SETTLE = 1.2, 0.5
def do_state(t):
    """-> (goc dang ve, so chi kim, so hien?, so hang bang)."""
    k = max([i for i, s in enumerate(TS) if t >= s], default=-1)
    if k < 0: return LAN[0][0], None, False, 0
    x = t - TS[k]; a1, f1 = LAN[k]; a0 = a1 if k == 0 else LAN[k - 1][0]; f0 = None if k == 0 else LAN[k - 1][1]
    if x < MOVE + SETTLE:
        e = ease(x / MOVE); a = lerp(a0, a1, e)
        return a, (round(tmodel(P, a), 2) if f0 is not None else None), False, k
    return a1, f1, True, k + 1

def s_do(img, d, t, sc):
    a, f, show, n = do_state(t)
    rig(d, a, f)
    chips(d, round(a) if show else a, f if show else None, a_show=show)
    table(d, n, hl=n - 1 if show else -1)

def _kiem_dong_bo():
    import copy; clip = copy.deepcopy(CLIP); build(clip)
    sc = [s for s in clip["scenes"] if s["key"] == "do"][0]; t = 0.0; bad = []
    while t < sc["T"]:
        a, f, show, n = do_state(t)
        if show and (a, f) != LAN[n - 1]: bad.append(round(t, 2))
        t += 0.05
    if TS[-1] + MOVE + SETTLE + 0.8 > sc["T"]: bad.append("lan cuoi qua sat cuoi canh")
    return bad

# ---------------- canh 3: Dap an - cong hai luc cang o goc 150 do (dung ti le) ----------------
PN = 100                    # px moi N
def dashed(d, q, pf, col, a, n=12):
    for j in range(n):
        s0, s1 = j / n, (j + 0.55) / n
        d.line([(lerp(q[0], pf[0], s0), lerp(q[1], pf[1], s0)), (lerp(q[0], pf[0], s1), lerp(q[1], pf[1], s1))], fill=A(col, a), width=4)

def s_dapan(img, d, t, sc):
    M = sc["M"]; k0 = appear(t, 0.1, 0.4)
    card(d, (40, 380, 1040, 1300), fill=A(PAPER, k0), outline=A(LIGHT, k0), r=18, w=3)
    o = (540, 900); f = LAN[2][1]; L = f * PN; h = math.radians(DD / 2)
    us = [(-math.sin(h), -math.cos(h)), (math.sin(h), -math.cos(h))]
    g = 0.05 + 0.95 * ease((t - 0.4) / 1.4)
    ps = [(o[0] + u[0] * L, o[1] + u[1] * L) for u in us]
    for p in ps: arrow(d, o, (lerp(o[0], p[0], g), lerp(o[1], p[1], g)), A(BLUE, k0), w=8, head=26)
    text(d, (ps[0][0] + 10, ps[0][1] + 75), "3,86 N", 55, BLUE, anchor="lm", alpha=k0)
    text(d, (ps[1][0] - 10, ps[1][1] + 75), "3,86 N", 55, BLUE, anchor="rm", alpha=k0)
    d.arc([o[0] - 60, o[1] - 60, o[0] + 60, o[1] + 60], -90 - DD / 2, -90 + DD / 2, fill=A(ORANGE, k0), width=5)
    text(d, (o[0] + 22, o[1] - 105), "150°", 55, DORANGE, anchor="lm", alpha=k0)
    k1 = appear(t, M[1], 0.5)
    pf = (o[0], o[1] - 2 * f * math.cos(h) * PN)
    assert abs((o[1] - pf[1]) / PN - 2.0) < 0.01
    for q in ps: dashed(d, q, pf, GRAY, k1)
    if k1 > 0:
        arrow(d, o, pf, A(GREEN, k1), w=10, head=30)
        text(d, (pf[0], pf[1] - 55), "hợp lực 2,0 N", 55, DGREEN, alpha=k1)
        arrow(d, o, (o[0], o[1] + 2.0 * PN), A(RED, k1), w=10, head=30)                # trong luc vat, cung ti le
        text(d, (o[0] + 40, o[1] + 140), "vật 2,0 N", 55, RED, anchor="lm", alpha=k1)
    dot(d, o[0], o[1], 11, NAVY, WHITE)
    kd = appear(t, M[2], 0.45)
    pill(d, W / 2, 320, "ĐÁP ÁN · Gần 4 N", NAVY, kd, size=55)
    card(d, (40, 1320, 1040, 1440), fill=A(WHITE, kd), outline=A(NAVY, kd), r=24, w=4)
    text(d, (W / 2, 1380), "3,86 N ≈ 4 N", 58, NAVY, alpha=kd)

# ---------------- canh 4: Bay - cong so hai so chi (goc 90) ----------------
def s_bay(img, d, t, sc):
    M = sc["M"]; k0 = appear(t, 0.1, 0.4)
    # trai: cong so
    card(d, (40, 380, 520, 1080), fill=A(WHITE, k0), outline=A(DRED, k0), w=5)
    text(d, (280, 450), "Cộng số", 58, DRED, alpha=k0)
    atext(d, (280, 560), "α = 90°", 55, DORANGE, alpha=k0)
    text(d, (280, 700), "1,41 + 1,41", 58, INK, alpha=k0)
    text(d, (280, 830), "≠ vật 2,0 N", 58, DRED, alpha=k0)
    kx = appear(t, M[0] + 2.0, 0.4)
    if kx > 0:
        cx, cy, r = 280, 990, 46
        d.line([(cx - r, cy - r), (cx + r, cy + r)], fill=A(DRED, kx), width=12); d.line([(cx - r, cy + r), (cx + r, cy - r)], fill=A(DRED, kx), width=12)
    # phai: cong vecto (hinh thoi vuong, dung ti le)
    k1 = appear(t, M[1], 0.5)
    card(d, (560, 380, 1040, 1080), fill=A(WHITE, k1), outline=A(DGREEN, k1), w=5)
    text(d, (800, 450), "Cộng vectơ", 58, DGREEN, alpha=k1)
    if k1 > 0:
        pn = 100; o = (800, 860); h = math.radians(45); L = 1.41 * pn
        p1 = (o[0] - L * math.sin(h), o[1] - L * math.cos(h)); p2 = (o[0] + L * math.sin(h), o[1] - L * math.cos(h))
        pf = (o[0], o[1] - 2 * L * math.cos(h))
        for q in (p1, p2):
            for j in range(10):
                s0, s1 = j / 10, (j + 0.55) / 10
                d.line([(lerp(q[0], pf[0], s0), lerp(q[1], pf[1], s0)), (lerp(q[0], pf[0], s1), lerp(q[1], pf[1], s1))], fill=A(GRAY, k1), width=4)
        arrow(d, o, p1, A(BLUE, k1), w=7, head=22); arrow(d, o, p2, A(BLUE, k1), w=7, head=22)
        arrow(d, o, pf, A(GREEN, k1), w=9, head=24)
        text(d, (p1[0] - 12, p1[1] + 30), "1,41", 55, BLUE, anchor="rm", alpha=k1)
        text(d, (p2[0] + 12, p2[1] + 30), "1,41", 55, BLUE, anchor="lm", alpha=k1)
        text(d, (800, 560), "đường chéo", 55, DGREEN, alpha=k1)
        text(d, (800, 935), "= 2,0 N", 58, DGREEN, alpha=k1)
    kv = appear(t, M[1] + 2.2, 0.4)
    if kv > 0:
        cx, cy = 800, 1015
        d.line([(cx - 44, cy), (cx - 12, cy + 34), (cx + 48, cy - 40)], fill=A(DGREEN, kv), width=12, joint="curve")
    k3 = appear(t, M[2] - 0.1, 0.4)
    if k3 > 0:
        yk = 1130 + (1 - k3) * 30
        card(d, (40, yk, 1040, yk + 330), fill=A(WHITE, k3), outline=A(NAVY, k3), w=6)
        pill(d, W / 2, yk + 70, "CHƯA NÓI ĐƯỢC", NAVY, k3)
        text(d, (W / 2, yk + 215), "Dây chịu tối đa bao nhiêu?", 58, INK, alpha=k3)

# ---------------- canh 5: Thu nghi ----------------
def s_end(img, d, t, sc):
    M = sc["M"]; k = appear(t, 0.15, 0.4)
    rig(d, CHOT_A, None, pl="0,3 kg (3,0 N)", alpha=k)
    chip(d, (620, 690, 1040, 790), "α = 90°", DORANGE, a=k)
    card(d, (40, 860, 1040, 1590), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    text(d, (W / 2, 950), "Góc 90°, vật 3,0 N.", 58, INK, alpha=k)
    text(d, (W / 2, 1050), "Mỗi lực kế chỉ bao nhiêu?", 58, DORANGE, alpha=k)
    kg = appear(t, M[0] + 2.5, 0.5)
    card(d, (90, 1150, 990, 1330), fill=A((255, 247, 237), kg), r=24)
    text(d, (W / 2, 1240), "Nhìn lại hàng 90° trong bảng.", 55, DORANGE, alpha=kg)
    bar_dem(d, 1450, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return ([(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding")]
            + [(do["t0"] + s + MOVE + SETTLE, "tap") for s in TS]
            + [(da["t0"] + da["M"][2], "ding"), (b["t0"] + b["M"][0] + 2.0, "buzz"), (e["t0"] + 0.15, "open")])

CLIP = dict(id="tn-l10-tonghopluc-03", header="VẬT LÍ 10 · VÍ DỤ", footer="Tổng hợp lực · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Treo vật bằng hai dây", draw=s_hook, tail=0.2, caps=[
   ("Vật 0,2 kg, hai lực kế.", 3.4),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Mở rộng hai dây", draw=s_do, tail=0.5, caps=[
   ("Dời hai móc lại gần: 30°.", 3.4),
   ("Dời ra xa hơn: 90°.", 3.4),
   ("Dời ra sát hai đầu: 150°.", 3.4)]),
 dict(key="dapan", title="Cộng hai lực căng", draw=s_dapan, tail=0.4, caps=[
   ("Vẽ hai lực căng ở góc 150°.", 2.8),
   ("Đường chéo đỡ đúng vật 2,0 N.", 2.8),
   ("Đáp án: gần 4 N.", 2.6)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Cộng thẳng hai số chỉ?", 3.2),
   ("Phải cộng theo hình thoi.", 3.4),
   ("Còn bỏ ngỏ.", 3.9)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("Dừng lại, tự trả lời.", 6.5)]),
])

if __name__ == "__main__" and "--kiem-dong-bo" in __import__("sys").argv:
    print("lệch:", _kiem_dong_bo() or "không")
