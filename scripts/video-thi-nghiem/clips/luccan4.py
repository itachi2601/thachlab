# Clip: tn-l10-luc-can-luc-nang-04 - Nguoi nhay du: ba giai doan roi, bung du, toc do gioi han moi (vi_du, mo phong; 2/12/2026)
# So lieu tu content/thi-nghiem/tn-l10-luc-can-luc-nang-04.json:
#   tham_so m = 80 kg (mac dinh) ; mo_hinh m.dv/dt = m.g - k.v^2, k = m.g/v_gh^2, v_gh = 50 m/s chua mo du, 5 m/s da mo ;
#   so_lieu_mau (t s, v m/s): 1 9,7 ; 2 18,7 ; 5 37,7 ; 10 48,1 ; 12 49,1 ; 16 49,8 (cham tron tren do thi).
#   Them (gia_thiet kho, 2/12): bung du o t = 16 s, k tang deu theo cap so nhan trong 2 s -> v ~ 5 m/s sau t ~ 19 s
#   (tu suy tu mo_hinh, ghi o so_lieu_mau.ghi_chu). So doc v(t) tren man = tinh tu mo hinh, lam tron.
# Du doan (K10, khong nut): dang roi rat nhanh thi du bung -> ngay sau do nguoi chuyen dong ra sao?
#   Dap an: van di xuong, cham dan (goi_y_mo_phong.diem_nhan). Hop exp dung TRUOC clip dang noi san -> de xuat sua.
# KHONG trung: Cau 3 (da mo du, roi deu 5 m/s, nhan xet luc) ; thu thach (80 kg roi deu, luc can = 800 N) -> khong
#   hien so luc (N) nao ; mo bai tl64-q1 (hai to giay).
# Bay = hien_tuong_hay_sai[1] ("luc can lon hon trong luong nen thoi nhanh them"): hai nguoi roi deu 50 m/s va 5 m/s,
#   hai mui ten bang nhau.
# Chot (ca tu suy, ghi_chu kho): nguoi + du 100 kg, cung loai du -> v_gh = 5.sqrt(100/80) ~ 5,6 m/s: NHANH hon 5 m/s.
#   Buoc chua chieu: trong luong lon hon -> can luc can lon hon -> phai roi nhanh hon. Dap so khong hien.
from engine import *

G, M_KG, VG1, VG2, T_MO, RAMP = 9.8, 80, 50.0, 5.0, 16.0, 2.0
K1, K2 = M_KG * G / VG1 ** 2, M_KG * G / VG2 ** 2
ROWS = [(1, 9.7), (2, 18.7), (5, 37.7), (10, 48.1), (12, 49.1), (16, 49.8)]   # so_lieu_mau
NOTE = (60, 64, 84); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); EMPTY = (148, 140, 128)
SKY = (214, 234, 250); SUIT = (13, 148, 136); CANOPY = (234, 88, 12); CANOPY_D = (154, 52, 18)
def vn(x, n=1): return f"{x:.{n}f}".replace(".", ",")

def k_at(ts):
    if ts < T_MO: return K1
    if ts < T_MO + RAMP: return K1 * (K2 / K1) ** ((ts - T_MO) / RAMP)
    return K2

# bang mo hinh moi 0,01 s: (v m/s, Fc/P, quang duong m)
TAB = []
_v = _s = 0.0; _dt = 1e-4; _t = 0.0
for _i in range(2501):
    TAB.append((_v, k_at(_t) * _v * _v / (M_KG * G), _s))
    for _j in range(100):
        _v += (G - k_at(_t) * _v * _v / M_KG) * _dt; _s += _v * _dt; _t += _dt
def st(ts):
    i = int(clamp(ts, 0, 25) * 100); return TAB[min(i, len(TAB) - 1)]

def pill(d, cx, cy, s, fill, alpha=1.0, size=58):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(fill, alpha), r=38)
    text(d, (cx, cy), s, size, WHITE, alpha=alpha)

def bar(d, y, t, t0, t1, col, a=1.0, x0=110, x1=970):
    """thanh dem lien (khong chia cham), ngan dan tu t0 toi t1."""
    p = clamp((t - t0) / (t1 - t0))
    card(d, (x0, y, x1, y + 72), fill=A(WHITE, a), outline=A(EMPTY, a), r=30, w=4)
    xr = x0 + (x1 - x0) * (1 - p)
    if xr - x0 > 40: card(d, (x0, y, xr, y + 72), fill=A(col, a), r=30)

# ---------------- hinh nguoi + du ----------------
def diver(d, cx, cy, ok, a=1.0, s=1.0):
    """ok: do bung du 0..1. ok = 0: nam sap (nhin ngang); ok > 0: treo thang duoi tan du."""
    c = lambda col: A(col, a)
    if ok <= 0:
        d.rounded_rectangle([cx - 80 * s, cy - 22 * s, cx + 60 * s, cy + 22 * s], radius=int(20 * s), fill=c(SUIT))
        d.ellipse([cx - 128 * s, cy - 26 * s, cx - 76 * s, cy + 26 * s], fill=c((240, 200, 160)), outline=c(NAVY), width=3)
        for dy in (-1, 1):
            d.line([(cx - 60 * s, cy - 10 * s), (cx - 120 * s, cy - 70 * s * (1 if dy < 0 else 0.6))], fill=c(SUIT), width=int(14 * s))
            d.line([(cx + 55 * s, cy), (cx + 130 * s, cy - (40 if dy < 0 else 10) * s)], fill=c(SUIT), width=int(16 * s))
        d.rounded_rectangle([cx - 30 * s, cy - 44 * s, cx + 40 * s, cy - 18 * s], radius=int(8 * s), fill=c(CANOPY_D))  # tui du
        return
    cw, ch = (60 + 260 * ok) * s, (30 + 100 * ok) * s; ty = cy - 250 * s
    d.chord([cx - cw / 2, ty - ch, cx + cw / 2, ty + ch], 180, 360, fill=c(CANOPY), outline=c(CANOPY_D), width=4)
    for fx in (-0.5, -0.17, 0.17, 0.5):
        d.line([(cx + fx * cw, ty), (cx + fx * 30 * s, cy - 40 * s)], fill=c(NAVY), width=3)
    d.ellipse([cx - 24 * s, cy - 92 * s, cx + 24 * s, cy - 44 * s], fill=c((240, 200, 160)), outline=c(NAVY), width=3)
    d.rounded_rectangle([cx - 24 * s, cy - 44 * s, cx + 24 * s, cy + 40 * s], radius=int(16 * s), fill=c(SUIT))
    for fx in (-1, 1):
        d.line([(cx + fx * 18 * s, cy - 36 * s), (cx + fx * 30 * s, cy - 50 * s)], fill=c(SUIT), width=int(12 * s))
        d.line([(cx + fx * 10 * s, cy + 36 * s), (cx + fx * 14 * s, cy + 110 * s)], fill=c(SUIT), width=int(15 * s))

def forces(d, cx, cy, ratio, a=1.0, P=80, dx=0):
    """luc can (len, xanh) = ratio x trong luc (xuong, do). Diem dat o giua nguoi."""
    L = P * ratio
    if L > 8: arrow(d, (cx + dx, cy - 30), (cx + dx, cy - 30 - L), A(BLUE, a), w=9, head=26)
    arrow(d, (cx + dx, cy + 30), (cx + dx, cy + 30 + P), A(RED, a), w=9, head=26)

def sky(d, y0, y1, off, a=1.0):
    d.rectangle([40, y0, 1040, y1], fill=A(SKY, a))
    for i, x in enumerate((90, 200, 470, 520, 640, 960, 1000, 410)):
        h = y1 - y0; y = y0 + (i * 137 - off) % h
        if y + 70 < y1: d.line([(x, y), (x, y + 70)], fill=A(WHITE, a), width=6)

# ---------------- canh 1: du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    sky(d, 270, 860, 260 * t)
    diver(d, 540, 560, 0)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 920 + (1 - a) * 30
    card(d, (40, y0, 1040, y0 + 640), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, W / 2, y0 + 62, "DỰ ĐOÁN", PURPLE, a)
    for j, s1 in enumerate(("Đang rơi nhanh, dù bung.", "Ngay sau đó người", "chuyển động ra sao?")):
        text(d, (W / 2, y0 + 175 + j * 90), s1, 60, INK, alpha=a)
    bar(d, y0 + 500, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: tien hanh (do thi v-t ve dan) ----------------
GX0, GX1, GY0, PXV = 175, 1000, 1480, 10.0            # truc t 0-24 s, v 0-60 m/s (10 px moi m/s)
def GX(ts): return GX0 + ts * (GX1 - GX0) / 24
def GY(v): return GY0 - v * PXV

def axes(d, a=1.0):
    d.line([(GX0, GY0), (GX1 + 20, GY0)], fill=A(NAVY, a), width=4)
    d.line([(GX0, GY0), (GX0, GY(60) - 10)], fill=A(NAVY, a), width=4)
    for v in range(0, 61, 10):
        d.line([(GX0 - 10, GY(v)), (GX0, GY(v))], fill=A(NAVY, a), width=3)
        if v % 20 == 0: text(d, (GX0 - 18, GY(v)), str(v), 55, INK, anchor="rm", alpha=a)
    for ts in range(0, 25, 4):
        d.line([(GX(ts), GY0), (GX(ts), GY0 + 10)], fill=A(NAVY, a), width=3)
        if ts % 8 == 0: text(d, (GX(ts), GY0 + 45), str(ts), 55, INK, alpha=a)
    text(d, (GX0 + 20, GY(60) - 40), "v (m/s)", 56, BLUE, anchor="lm", alpha=a)
    text(d, (GX1 + 20, GY0 + 110), "t (s)", 56, INK, anchor="rm", alpha=a)

def curve(d, ts_end, a=1.0):
    pts = [(GX(i / 100), GY(TAB[i][0])) for i in range(0, int(min(ts_end, 24) * 100) + 1, 5)]
    if len(pts) > 1: d.line(pts, fill=A(BLUE, a), width=7, joint="curve")
    for tr, vr in ROWS:
        if ts_end >= tr: dot(d, GX(tr), GY(vr), 11, A(DORANGE, a))

def sim_t(t, M):
    """thoi gian mo phong theo thoi gian canh: bung du dung moc phu de M[2]."""
    k = [(0.6, 0.0), (M[2], T_MO), (M[2] + 4.0, 19.0), (M[2] + 5.2, 24.0)]
    if t <= k[0][0]: return 0.0
    for (a0, b0), (a1, b1) in zip(k, k[1:]):
        if t <= a1: return b0 + (b1 - b0) * (t - a0) / (a1 - a0)
    return 24.0

def ok_of(ts): return clamp((ts - T_MO) / RAMP)

def s_do(img, d, t, sc):
    ts = sim_t(t, sc["M"]); v, r, s = st(ts)
    sky(d, 270, 840, s * 7)
    diver(d, 330, 640, ok_of(ts))
    forces(d, 330, 640, r, P=60, dx=0 if ok_of(ts) <= 0 else 80)   # P = 60 px: cuc dai 4,5 P van trong o troi
    card(d, (580, 300, 1020, 520), fill=WHITE, outline=NAVY, w=4)
    tr = int(round(ts)); vr = st(tr)[0]                 # nhan doc so: t lam tron + v mo hinh dung tai t do (khop kho)
    text(d, (800, 360), f"t = {tr} s", 62, INK)
    text(d, (800, 455), f"v = {int(round(vr))} m/s", 62, BLUE)
    text(d, (600, 590), "↑ lực cản", 58, BLUE, anchor="lm")
    text(d, (600, 670), "↓ trọng lực", 58, RED, anchor="lm")
    text(d, (600, 770), "người + dù 80 kg", 56, NOTE, anchor="lm")
    axes(d); curve(d, ts)
    if ts >= T_MO:
        k = appear(t, sc["M"][2], 0.4)
        for y in range(int(GY(60)), GY0, 28): d.line([(GX(T_MO), y), (GX(T_MO), y + 14)], fill=A(CANOPY_D, k), width=4)
        text(d, (GX(T_MO) + 14, GY(60) + 10), "bung dù", 56, CANOPY_D, anchor="lm", alpha=k)

# ---------------- canh 3: dap an + rut ra ----------------
def s_dapan(img, d, t, sc):
    M = sc["M"]; ka = appear(t, -0.5, 0.4)
    card(d, (60, 260, 1020, 360), fill=A((220, 252, 231), ka), outline=A(GREEN, ka), w=5)
    text(d, (W / 2, 310), "ĐÁP ÁN · Đi xuống, chậm dần", 60, DGREEN, alpha=ka)
    ts = 16.6 + 0.25 * clamp(t / sc["T"]); v, r, s = st(ts)          # vua bung du: Fc > P
    sky(d, 400, 1120, 150 * t)
    diver(d, 330, 880, ok_of(ts))
    forces(d, 330, 880, r, dx=80)
    kv = appear(t, 2.3, 0.45)
    arrow(d, (600, 800), (600, 1000), A(DGREEN, kv), w=9, head=26)
    text(d, (640, 900), "vận tốc", 58, DGREEN, anchor="lm", alpha=kv)
    kr = appear(t, M[1], 0.45)
    if kr <= 0: return
    y0 = 1180 + (1 - kr) * 30
    card(d, (40, y0, 1040, y0 + 260), fill=A(WHITE, kr), outline=A(GREEN, kr), w=6)
    pill(d, W / 2, y0 + 62, "RÚT RA", GREEN, kr)
    text(d, (W / 2, y0 + 175), "Lực cản > trọng lượng: chậm dần", 58, DGREEN, alpha=kr)

# ---------------- canh 4: bay + chua noi duoc ----------------
def s_bay(img, d, t, sc):
    M = sc["M"]
    k3 = appear(t, M[3] - 0.1, 0.45); a1 = appear(t, 0.2, 0.4) * (1 - k3)
    sky(d, 270, 1040, 200 * t)
    diver(d, 270, 700, 0); forces(d, 270, 700, 1.0, P=110)
    diver(d, 800, 760, 1.0); forces(d, 800, 760, 1.0, P=110, dx=80)
    kl = appear(t, 0.2, 0.4)
    text(d, (270, 940), "50 m/s", 62, INK, alpha=kl); text(d, (800, 990), "5 m/s", 62, INK, alpha=kl)
    if a1 > 0:
        card(d, (40, 1100, 1040, 1330), fill=A(WHITE, a1), outline=A(RED, a1), w=6)
        pill(d, W / 2, 1165, "BẪY", RED, a1)
        q = "“Rơi đều vì cản > trọng lượng”"
        ks = clamp((t - M[1]) / 0.4); f = F(56); lw = tw(d, q, f); yy = 1265
        text(d, (W / 2, yy), q, 56, mix(RED, GRAY, ks), alpha=a1)
        if ks > 0: d.line([(W / 2 - lw / 2 - 6, yy + 2), (W / 2 - lw / 2 - 6 + (lw + 12) * ks, yy + 2)], fill=A(RED, 0.85 * a1), width=6)
        if ks > 0: text(d, (W / 2 - lw / 2 - 50, yy), "✗", 64, RED, alpha=a1)
        kv = appear(t, M[2], 0.45) * a1
        if kv > 0:
            card(d, (40, 1370, 1040, 1520), fill=A((220, 252, 231), kv), outline=A(GREEN, kv), w=5)
            text(d, (W / 2, 1445), "✓ Lực cản = trọng lượng", 58, DGREEN, alpha=kv)
    if k3 > 0:
        card(d, (40, 1100, 1040, 1520), fill=A(WHITE, k3), outline=A(NAVY, k3), w=6)
        pill(d, W / 2, 1170, "CHƯA NÓI ĐƯỢC", NAVY, k3)
        text(d, (W / 2, 1300), "Số liệu: minh hoạ.", 58, INK, alpha=k3)
        text(d, (W / 2, 1400), "Cản theo v²: giả định.", 58, INK, alpha=k3)

# ---------------- canh 5: thu nghi ----------------
def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    sky(d, 270, 700, 320 * t, a=k)
    diver(d, W / 2 + 40 * math.sin(1.3 * t), 610, 1.0, a=k, s=0.9)
    card(d, (40, 740, 1040, 1560), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, W / 2, 810, "THỬ NGHĨ", ORANGE, k)
    for j, s1 in enumerate(("Người + dù 100 kg, cùng dù:", "rơi đều nhanh hay chậm", "hơn 5 m/s?")):
        text(d, (W / 2, 925 + j * 88), s1, 60, INK, alpha=k)
    kg = appear(t, 2.7, 0.45) * k
    if kg > 0:
        card(d, (110, 1180, 970, 1300), fill=A((255, 247, 237), kg), r=24)
        text(d, (W / 2, 1240), "Lúc nãy: 80 kg", 56, DORANGE, alpha=kg)
    bar(d, 1380, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding"),
            (do["t0"] + do["M"][2], "tap"), (da["t0"] + 0.1, "ding"), (da["t0"] + da["M"][1], "tap"),
            (b["t0"] + b["M"][1], "buzz"), (b["t0"] + b["M"][2], "ding"), (b["t0"] + b["M"][3] - 0.1, "tap"), (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-luc-can-luc-nang-04", header="VẬT LÍ 10 · MÔ PHỎNG", cues=_cues,
    footer="Lực cản và lực nâng · thachlab.id.vn", scenes=[
 dict(key="hook", title="Nhảy dù", draw=s_hook, tail=0.2, caps=[
   ("Nhảy ra, chưa mở dù.", 2.9),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Đồ thị tốc độ theo thời gian", draw=s_do, tail=0.3, caps=[
   ("Số liệu minh hoạ.", 2.5),
   ("Cản lớn dần theo tốc độ.", 3.0),
   ("Giây 16: dù bung.", 2.5),
   ("Theo dõi hai mũi tên.", 2.8)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.4, caps=[
   ("Vừa bung dù.", 4.2),
   ("Dù rộng: rơi đều chậm hơn.", 3.6)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Cả hai đang rơi đều.", 2.8),
   ("So hai mũi tên.", 2.5),
   ("Hai lực bằng nhau.", 3.4),
   ("Chưa nói được.", 2.8)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.4, caps=[
   ("Dừng lại, tự trả lời.", 7.1)]),
])
