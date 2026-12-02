# Clip: tn-l12-dttruong-03 - Radio ro khi bep tu chay (ban 1, 2/12/2026, nhom B vi_du: mo phong dung hinh)
# Kho loai "vi_du": clip la MO PHONG dung hinh, khong co tieng that -> "re" the hien bang HINH: man tin hieu trong radio
#   (song dai muot + vach nhieu cao theo B) va cung song o loa (tron = nghe ro, rang cua = re).
# So lieu lay tu content/thi-nghiem/tn-l12-dttruong-03.json, kiem bang _kiem_so():
#   tham_so f mac dinh 25 kHz; so_lieu_mau d = 0,5 / 1 / 2 / 4 m -> B = 4,0 / 2,0 / 1,0 / 0,5 μT (bo hang 3 m cho gon).
#   Tam ton sat o 1 m: kho chi ghi dinh tinh "re giam ro ret" -> KHONG ghi so B, chi ve vach nhieu thap han.
# Du doan (khac quiz mo bai von hoi nguyen nhan re): chan tam ton sat giua bep va radio (1 m) -> re the nao?
#   Dap an: giam ro (kho quan_sat[2]). Khong ve nut A-D (K10), khong to mau goi y.
# Bay = hien_tuong_hay_sai[3]: "tat loa la het nhieu" -> hai khung loa bat / loa tat, man tin hieu trong mach van nhieu.
# Chua noi duoc = khong_chung_minh[0]: muc re chua co so do, chi B do bang tu ke.
# THU NGHI (= cau_chot khung web, ca tu suy ghi trong kho so_lieu_mau.ghi_chu): o 4 m tu ke chi 0,5 μT; o dau chi 0,4 μT?
#   -> d.B khong doi = 2 μT.m -> d = 5 m (trong dai tham_so 0,2-10 m). Dap so khong hien tren man; bai khong co cau nao ve d-B.
from engine import *

DRED = (185, 28, 28); DGREEN = (21, 110, 55); DPURP = (76, 29, 149); NOTE = (70, 75, 95)
SCR = (22, 30, 52); SIG = (74, 222, 128); NOISE = (251, 146, 60); STEEL = (148, 163, 184)
FS = 58
ROWS = [(0.5, 4.0), (1.0, 2.0), (2.0, 1.0), (4.0, 0.5)]


def _kiem_so():
    import json
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l12-dttruong-03.json")))
    hang = [tuple(h) for h in k["so_lieu_mau"]["hang"]]
    assert all(r in hang for r in ROWS)
    ts = {x["ky_hieu"]: x for x in k["tham_so"]}
    assert ts["f"]["mac_dinh"] == 25000 and ts["d"]["min"] <= 5 <= ts["d"]["max"]
    assert all(abs(dd * b - 2.0) < 1e-9 for dd, b in ROWS) and abs(2.0 / 0.4 - 5) < 1e-9   # ca chot tu suy
_kiem_so()


def vn(x, nd=1): return f"{x:.{nd}f}".replace(".", ",")


def countdown(d, y, t, tc, tend, a=1.0):
    if t <= tc: return
    p = clamp((t - tc) / (tend - tc))
    d.rounded_rectangle([110, y, 970, y + 70], radius=35, fill=A((237, 233, 254), a))
    if p < 1: d.rounded_rectangle([110, y, 110 + max(70, 860 * (1 - p)), y + 70], radius=35, fill=A(DPURP, a))


def pill(d, s, y, a, color=NAVY, size=56):
    if a <= 0: return
    pw = tw(d, s, F(size)) + 60
    card(d, (W / 2 - pw / 2, y - 40, W / 2 + pw / 2, y + 40), fill=A(color, a), r=38)
    text(d, (W / 2, y), s, size, WHITE, alpha=a)


def XD(dm): return 330 + 150 * dm                     # vi tri radio (m) -> x man hinh


def stove(d, on, x0=60, y=560, a=1.0, lab=True):
    card(d, (x0, y, x0 + 250, y + 80), fill=A((60, 64, 80), a), r=14)
    ring = mix((120, 125, 140), ORANGE, on)
    d.ellipse([x0 + 45, y + 14, x0 + 205, y + 66], outline=A(ring, a), width=6)
    d.rounded_rectangle([x0 + 40, y - 120, x0 + 210, y - 4], radius=12, fill=A((203, 213, 225), a), outline=A(NAVY, a), width=5)  # noi
    d.rectangle([x0 + 20, y - 108, x0 + 40, y - 92], fill=A(NAVY, a)); d.rectangle([x0 + 210, y - 108, x0 + 230, y - 92], fill=A(NAVY, a))
    if lab: text(d, (x0 + 125, y + 135), "bếp từ", FS, INK, alpha=a)


def radio(d, cx, y, noise, t, a=1.0, mute=False):
    """than radio cao 120 px, day o y + 120; loa ben phai: cung song tron (ro) hay rang cua (re)."""
    card(d, (cx - 75, y, cx + 75, y + 120), fill=A((220, 38, 38), a), r=16)
    d.ellipse([cx - 55, y + 25, cx + 5, y + 85], fill=A(NAVY, a))
    d.rectangle([cx + 20, y + 30, cx + 60, y + 50], fill=A(WHITE, a))
    d.line([(cx + 50, y), (cx + 90, y - 120)], fill=A(NAVY, a), width=6)                 # ang ten
    if mute:
        d.line([(cx - 50, y + 30), (cx, y + 80)], fill=A(WHITE, a), width=7); d.line([(cx, y + 30), (cx - 50, y + 80)], fill=A(WHITE, a), width=7)
        return
    for j in range(2):                                                                    # song am tu loa (ve sang trai, phia tren)
        r0 = 50 + 30 * j + 10 * ((t * 2) % 1)
        pts = []
        for i in range(13):
            th = math.radians(200 + 70 * i / 12)
            jit = noise * 16 * (1 if i % 2 else -1)
            pts.append((cx - 25 + (r0 + jit) * math.cos(th), y + 55 + (r0 + jit) * math.sin(th)))
        d.line(pts, fill=A(NOISE if noise > 0.15 else BLUE, a), width=5)


def scope(d, x0, y0, x1, y1, noise, t, a=1.0):
    d.rounded_rectangle([x0, y0, x1, y1], radius=18, fill=A(SCR, a))
    ym, h = (y0 + y1) / 2, (y1 - y0) * 0.22
    pts = [(x, ym - h * math.sin((x - x0) / 34 + t * 5) * (1 + 0.35 * math.sin((x - x0) / 170))) for x in range(int(x0) + 14, int(x1) - 14, 4)]
    d.line(pts, fill=A(SIG, a), width=5)
    if noise > 0.02:
        R0 = random.Random(int(t * 12))
        for x in range(int(x0) + 24, int(x1) - 24, 18):
            hh = noise * (y1 - y0) * 0.44 * R0.uniform(0.35, 1.0)
            d.line([(x, ym - hh), (x, ym + hh)], fill=A(NOISE, a), width=5)


def ruler(d, y, marks=(0.5, 1, 2, 4), a=1.0):
    d.line([(XD(0), y), (XD(4.3), y)], fill=A(NAVY, a), width=5)
    for m in (0,) + tuple(marks):
        d.line([(XD(m), y - 14), (XD(m), y + 14)], fill=A(NAVY, a), width=5)
    for m in marks:
        if m != 0.5: text(d, (XD(m), y + 50), f"{m:g} m" if m == 4 else f"{m:g}", FS, INK, alpha=a)


# ---------------- canh 1: Du doan ----------------
ON = 1.4


def s_hook(img, d, t, sc):
    M = sc["M"]
    on = appear(t, ON, 0.3)
    stove(d, on)
    radio(d, XD(1.0), 520, 0.7 * on, t)
    ruler(d, 665)
    text(d, (W / 2, 805), "tín hiệu radio", FS, NAVY)
    scope(d, 90, 845, 990, 965 if t >= M[1] - 0.2 else 1060, 0.7 * on, t)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1000 + (1 - a) * 40
    card(d, (50, y0, 1030, y0 + 500), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, "DỰ ĐOÁN", y0 + 62, a, color=PURPLE)
    for j, s2 in enumerate(("Chắn tấm tôn sắt giữa bếp", "và radio. Tiếng rè thế nào?")):
        text(d, (W / 2, y0 + 180 + j * 84), s2, 60, INK, alpha=a)
    countdown(d, y0 + 380, t, M[1] + 0.3, sc["T"] - 0.1, a)


# ---------------- canh 2: Tien hanh ----------------
MOVES = [(1.2, 1.7, 0.5, 1.0), (2.6, 3.1, 1.0, 2.0), (4.0, 4.6, 2.0, 4.0), (6.2, 6.9, 4.0, 1.0)]
ROW_T = [0.5, 1.9, 3.3, 4.8]
PL0, PL1 = 7.0, 7.6          # tam ton truot vao
SH0, SH1 = 7.6, 8.3          # nhieu giam


def d_at(t):
    dm = 0.5
    for a0, a1, f0, f1 in MOVES:
        if t >= a0: dm = lerp(f0, f1, ease((t - a0) / (a1 - a0)))
    return dm


def s_do(img, d, t, sc):
    stove(d, 1.0)
    dm = d_at(t)
    shield = ease((t - SH0) / (SH1 - SH0))
    nz = (2.0 / dm) / 4.0 * (1 - 0.8 * shield)                 # vach nhieu ti le B (kho), tam ton: chi giam dinh tinh
    radio(d, XD(dm), 520, nz, t)
    ruler(d, 665)
    kp = ease((t - PL0) / (PL1 - PL0))
    if kp > 0:                                                  # tam ton sat dung giua bep va radio (x ~ 0,25 m, khong de len radio o 1 m)
        yv = lerp(300, 380, 1 - kp)
        d.rectangle([XD(0.25) - 12, yv, XD(0.25) + 12, 660], fill=A(STEEL, kp), outline=A(NAVY, kp), width=4)
        text(d, (XD(0.25), yv - 45), "tôn", FS, NAVY, alpha=kp)
    text(d, (W / 2, 805), "tín hiệu radio", FS, NAVY)
    scope(d, 90, 845, 990, 1015, nz, t)
    # bang d - B (tu ke)
    card(d, (160, 1060, 920, 1150), fill=WHITE, outline=LIGHT, w=3)
    text(d, (390, 1105), "d (m)", FS, NAVY); text(d, (690, 1105), "B tính (μT)", FS, NAVY)
    for j, (dd, b) in enumerate(ROWS):
        k = appear(t, ROW_T[j], 0.35)
        if k <= 0: continue
        y = 1190 + j * 78
        hl = abs(dm - dd) < 0.05 and t < PL0
        if hl: d.rounded_rectangle([230, y - 36, 850, y + 36], radius=16, fill=(255, 237, 213))
        text(d, (390, y), vn(dd), FS, INK, alpha=k); text(d, (690, y), vn(b), FS, INK, alpha=k)


# ---------------- canh 3: Dap an + co che ----------------
MECH = 3.4


def wave_arrow(d, x0, x1, y, amp, col, a, ph):
    pts = [(x, y + amp * math.sin((x - x0) / 22 - ph)) for x in range(int(x0), int(x1), 4)]
    if len(pts) > 1: d.line(pts, fill=A(col, a), width=6)


def s_dapan(img, d, t, sc):
    ka = appear(t, 0.1, 0.4)
    pill(d, "ĐÁP ÁN · Rè giảm rõ", 300, ka)
    k1 = appear(t, 0.6, 0.45)
    if k1 > 0:
        card(d, (40, 380, 1040, 1380), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
        for row, sh in enumerate((False, True)):
            y = 600 + row * 450
            text(d, (W / 2, y - 150), "có tấm tôn" if sh else "không chắn", FS, NAVY if sh else INK, alpha=appear(t, 2.7, 0.45) * k1)
            stove(d, 1.0, x0=70, y=y, a=k1, lab=False)
            radio(d, 900, y - 40, 0.15 if sh else 0.7, t, a=k1)
            if not sh:
                wave_arrow(d, 330, 800, y + 20, 26, ORANGE, k1, t * 6)
            else:
                kk = appear(t, MECH, 0.4) * k1
                wave_arrow(d, 330, 560, y + 20, 26, ORANGE, k1, t * 6)
                d.rectangle([570, y - 110, 600, y + 130], fill=A(STEEL, k1), outline=A(NAVY, k1), width=4)
                wave_arrow(d, 610, 800, y + 20, 7, ORANGE, kk, t * 6)


# ---------------- canh 4: Bay + chua noi duoc ----------------
BX, BV, BC = 1.8, 4.0, 6.3


def s_bay(img, d, t, sc):
    a1 = appear(t, 0.3, 0.45)
    pill(d, "BẪY", 300, a1, color=DRED)
    ks = clamp((t - BX) / 0.4)
    s0 = "“Tắt loa là hết nhiễu”"
    text(d, (W / 2, 400), s0, 60, mix(INK, GRAY, ks), alpha=a1)
    if ks > 0:
        lw = tw(d, s0, F(60))
        d.line([(W / 2 - lw / 2 - 8, 402), (W / 2 - lw / 2 - 8 + (lw + 16) * ks, 402)], fill=A(DRED, 0.9 * a1), width=6)
        text(d, (W / 2 + lw / 2 + 50, 400), "✗", 80, DRED, alpha=ks * a1)
    if a1 > 0:
        card(d, (40, 470, 1040, 1120), fill=A(WHITE, a1), outline=A(LIGHT, a1), w=3)
        for x, lab, mute in ((290, "BẬT", False), (790, "TẮT", True)):
            text(d, (x, 530), lab, FS, INK, alpha=a1)
            radio(d, x + 30, 690, 0.7, t, a=a1, mute=mute)
            scope(d, x - 220, 900, x + 220, 1080, 0.7, t, a=a1)
        d.line([(W / 2, 500), (W / 2, 1090)], fill=A(LIGHT, a1), width=4)
    kv = appear(t, BV, 0.45)
    if kv > 0: text(d, (W / 2, 1190), "✓ Nhiễu vẫn trong mạch", FS, DGREEN, alpha=kv)
    k4 = appear(t, BC, 0.45)
    if k4 > 0:
        card(d, (40, 1270, 1040, 1410), fill=A(WHITE, k4), outline=A(NAVY, k4), w=5)
        text(d, (W / 2, 1340), "Mức rè chưa có số đo", FS, NAVY, alpha=k4)


# ---------------- canh 5: Chot + THU NGHI ----------------
END_Q, END_C, END_G = 0.2, 3.0, 2.8


def s_end(img, d, t, sc):
    k0 = appear(t, END_C, 0.5)
    card(d, (50, 290, 1030, 430), fill=A((236, 253, 243), k0), outline=A(GREEN, k0), w=6)
    text(d, (W / 2, 360), "B giảm khi radio ra xa", 60, DGREEN, alpha=k0)
    k1 = appear(t, END_Q, 0.5)
    card(d, (40, 470, 1040, 1590), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pill(d, "THỬ NGHĨ", 535, k1, color=ORANGE)
    for j, s in enumerate(("Ở 4 m, B tính được 0,5 μT.", "Ở đâu thì B = 0,4 μT?")):
        text(d, (W / 2, 640 + j * 80), s, 60, INK, alpha=k1)
    if k1 > 0:                                                   # bang so lieu da chieu (du kien, khong dien mau)
        card(d, (50, 830, 670, 910), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
        text(d, (170, 870), "d (m)", FS, NAVY, alpha=k1); text(d, (470, 870), "B tính (μT)", FS, NAVY, alpha=k1)
        for j, (dd, b) in enumerate(ROWS + [(None, 0.4)]):
            y = 955 + j * 72
            text(d, (170, y), "?" if dd is None else vn(dd), FS, PURPLE if dd is None else INK, alpha=k1)
            text(d, (470, y), vn(b), FS, INK, alpha=k1)
        radio(d, 830, 900, 0.5, t, a=k1)                         # radio + man tin hieu van chay (hinh khong dung yen)
        scope(d, 660, 1080, 1000, 1260, 0.5, t, a=k1)
    kg = appear(t, END_Q + END_G, 0.5)
    if kg > 0:
        card(d, (110, 1340, 970, 1430), fill=A((255, 247, 237), kg), r=24)
        text(d, (W / 2, 1385), "So từng cặp d và B", 56, ORANGE, alpha=kg)
    countdown(d, 1480, t, END_Q + 0.5, sc["T"] - 0.1, k1)


def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + ON, "tap"), (h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.1, "ding"),
            (do["t0"] + PL0, "tap"),
            (da["t0"] + 0.1, "ding"),
            (b["t0"] + 0.3, "buzz"), (b["t0"] + BV, "tap"),
            (e["t0"] + END_Q + 0.1, "open")]


CLIP = dict(id="tn-l12-dttruong-03", header="VẬT LÍ 12 · MÔ PHỎNG", footer="Điện từ trường · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Radio cạnh bếp từ", draw=s_hook, tail=0.3, caps=[
   ("Bật bếp, radio rè.", 2.6),
   ("Dừng lại, tự đoán.", 5.8)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Kéo radio ra xa dần.", 2.9),
   ("B mỗi chỗ là số ước tính.", 2.9),
   ("Về 1 m, chắn tấm tôn.", 2.9),
   ("Vạch nhiễu thấp hẳn.", 2.5)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("Từ trường biến thiên tới ăng ten.", MECH - 0.4),
   ("Tấm sắt chặn bớt từ trường.", 3.4)]),
 dict(key="bay", title="Bẫy và giới hạn", draw=s_bay, tail=0.2, caps=[
   ("Tắt loa đi.", 2.9),
   ("Màn vẫn đầy vạch.", BC - 3.3),
   ("Đây là mô phỏng.", 3.0)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.1, caps=[
   ("Dừng lại, tự trả lời.", 9.6)]),
])
