# Clip: tn-l12-apsuatdongnang-03 - Bong ban bep tha vao nuoc nong (ban 1, 2/12/2026, nhom B vi_du: mo phong dung hinh)
# Kho loai "vi_du": hien tuong doi thuong, clip la MO PHONG dung hinh (thay duyet, ngoai le T11) -> ghi "mô phỏng".
# So lieu lay tu content/thi-nghiem/tn-l12-apsuatdongnang-03.json, kiem bang _kiem_so():
#   tham_so t_nuoc mac dinh 80 °C; t_1 = 293 K; so_lieu_mau hang (353 K, 1,2 lan) -> p kin 1,0 -> 1,2 lan p ngoai.
#   Bong thung: khi thoat ra, p trong = p ngoai (1,0 lan; tu suy tu quan_sat[1] cua kho).
# Du doan (khac quiz mo bai: co che "phan tu nhanh hon" da hoi o do): bong THUNG mot lo nho, cung nuoc 80 °C,
#   co phong lai khong? -> Dap an: khong (quan_sat[1] cua kho). Khong ve nut A-D (K10).
# Bay = hien_tuong_hay_sai[1]: "hoi nuoc lot vao, them phan tu" -> hai khung 20 °C / 80 °C cung 12 phan tu, chi nhanh hon.
# Chua noi duoc = khong_chung_minh[0]: ap suat trong bong khong do truc tiep, 1,2 lan la so mo hinh.
# THU NGHI (= cau_chot khung web, ca tu suy ghi trong kho so_lieu_mau.ghi_chu): bong thung o 80 °C, bit lo, de nguoi ve 20 °C
#   -> p = 293/353 ≈ 0,83 lan p ngoai. Dap so khong hien tren man; khac 20->40 °C (1,07), 27->87 °C (1,2), 27->327 °C (2) cua bai.
from engine import *

DRED = (185, 28, 28); DGREEN = (21, 110, 55); DPURP = (76, 29, 149); NOTE = (70, 75, 95)
HOT = (255, 222, 200); HOT_D = (234, 88, 12); SHELL = (255, 250, 240)
FS = 58                                   # chu than canh (ve) -> 51 px trong mp4
T1, T2, P2 = 293, 353, 1.2                # K, K, lan p ngoai


def _kiem_so():
    import json
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l12-apsuatdongnang-03.json")))
    ts = {x["ky_hieu"]: x for x in k["tham_so"]}
    assert ts["t_nuoc"]["mac_dinh"] == 80 and ts["t_1"]["gia_tri"] == T1
    assert [T2, P2] in k["so_lieu_mau"]["hang"] and 80 + 273 == T2
    assert abs(T1 / T2 - 0.83) < 0.005            # ca tu suy cau chot (khong hien tren man)
_kiem_so()


def vn(x, nd=1): return f"{x:.{nd}f}".replace(".", ",")


random.seed(9)
MOL = [(random.random(), random.random(), random.uniform(0.22, 0.34) * random.choice((1, -1)),
        random.uniform(0.22, 0.34) * random.choice((1, -1))) for _ in range(16)]


def phase(t, Tfun, dt=0.05):
    s, tau = 0.0, 0.0
    while tau < t:
        h = min(dt, t - tau); s += math.sqrt(Tfun(tau) / 293.0) * h; tau += h
    return s


def ball_pts(cx, cy, R, dent):
    pts = []
    for i in range(96):
        th = 2 * math.pi * i / 96
        g = max(0.0, math.cos(th + math.pi / 2)) ** 6          # dinh vet bep o phia tren
        r = R * (1 - dent * g)
        pts.append((cx + r * math.cos(th), cy + r * math.sin(th)))
    return pts


def ball(d, cx, cy, R, dent, s, n=12, hole=False, a=1.0, mol=True):
    pts = ball_pts(cx, cy, R, dent)
    d.polygon(pts, fill=A(SHELL, a)); d.line(pts + [pts[0]], fill=A(NAVY, a), width=7, joint="curve")
    if hole:
        hx, hy = cx + R * math.cos(-0.35), cy + R * math.sin(-0.35)
        d.ellipse([hx - 13, hy - 13, hx + 13, hy + 13], fill=A(NAVY, a))
    if not mol: return
    top = cy - R * (1 - dent) + 0.22 * R
    x0, x1, y0, y1 = cx - 0.6 * R, cx + 0.6 * R, max(cy - 0.6 * R, top), cy + 0.62 * R
    for u0, v0, vu, vv in MOL[:n]:
        u = refl(u0 + vu * s, 0, 1); v = refl(v0 + vv * s, 0, 1)
        dot(d, x0 + u * (x1 - x0), y0 + v * (y1 - y0), 11, A(BLUE, a))


def cup(d, x0, x1, y0, y1, yw, a=1.0, label=True):
    d.rectangle([x0, yw, x1, y1], fill=A(HOT, a))
    d.line([(x0, y0), (x0, y1), (x1, y1), (x1, y0)], fill=A(NAVY, a), width=7)
    if label: text(d, ((x0 + x1) / 2, y1 - 52), "80 °C", FS, HOT_D, alpha=a)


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


CXL, CXR, R = 290, 790, 108
CUPS = ((90, 490), (590, 990))


# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    text(d, (CXL, 290), "Bóng kín", FS, INK)
    text(d, (CXR, 290), "Bóng thủng", FS, INK)
    s = phase(t, lambda _: T1)
    ball(d, CXL, 450, R, 0.42, s)
    ball(d, CXR, 450, R, 0.42, s, hole=True)
    if t > 1.2:                                            # chi lo thung
        k = appear(t, 1.2, 0.4)
        arrow(d, (CXR + 230, 330), (CXR + 112, 392), A(DRED, k), w=7, head=22)
        text(d, (CXR + 210, 300), "lỗ", FS, DRED, alpha=k)
    kb = appear(t, -0.4, 0.4)                              # nhan "cho bep" (kiem-v1 muc 2)
    if kb > 0:
        arrow(d, (425, 382), (CXL + 18, 392), A(DRED, kb), w=7, head=20)
        arrow(d, (655, 382), (CXR - 18, 392), A(DRED, kb), w=7, head=20)
        text(d, (W / 2, 365), "chỗ bẹp", FS, DRED, alpha=kb)
    for x0, x1 in CUPS: cup(d, x0, x1, 600, 820, 640)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 880 + (1 - a) * 40
    card(d, (50, y0, 1030, y0 + 500), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, "DỰ ĐOÁN", y0 + 62, a, color=PURPLE)
    for j, s2 in enumerate(("Thả bóng thủng vào nước 80 °C.", "Bóng có phồng lại không?")):
        text(d, (W / 2, y0 + 180 + j * 84), s2, 60, INK, alpha=a)
    countdown(d, y0 + 380, t, M[1] + 0.3, sc["T"] - 0.1, a)


# ---------------- canh 2: Tien hanh ----------------
D0, D1 = 0.5, 1.6          # tha vao nuoc
H0, H1 = 2.9, 9.6          # nong dan (tua nhanh 2 phut)


def h_at(t): return ease((t - H0) / (H1 - H0))
def T_at(t): return T1 + (T2 - T1) * h_at(t)


def s_do(img, d, t, sc):
    cy = lerp(450, 712, ease((t - D0) / (D1 - D0)))
    h = h_at(t)
    for x0, x1 in CUPS: cup(d, x0, x1, 560, 880, 590, label=False)
    s = phase(t, T_at)
    dent_k = 0.42 * (1 - ease((h - 0.25) / 0.6))           # bong kin phong dan khi p vuot p ngoai
    ball(d, CXL, cy, R, dent_k, s)
    nleak = int(round(6 * h))                              # bong thung: 6 phan tu thoat qua lo
    ball(d, CXR, cy, R, 0.42, s, n=12 - nleak, hole=True)
    hx, hy = CXR + R * math.cos(-0.35), cy + R * math.sin(-0.35)
    if H0 - 0.3 < t < H1 + 0.6 and cy > 700:               # bot khi to noi tu lo len mat nuoc (kiem-v1 muc 1)
        for j in range(4):
            q = (t * 0.9 + j / 4) % 1
            bx = hx + 26 * q + 8 * math.sin(6 * q + j); by = lerp(hy - 18, 606, q)
            d.ellipse([bx - 17, by - 17, bx + 17, by + 17], fill=(191, 219, 254), outline=(30, 64, 175), width=5)
    for x in (CXL, CXR):                                   # kep giu cho bep ngap nuoc
        d.line([(x, cy - R * 0.58), (x, cy - R * 0.58 - 200)], fill=NAVY, width=9)
    text(d, (W / 2, 950), "T của khí trong bóng", FS, NAVY)
    Ts = f"{T1} K" if t < H0 else (f"{T2} K" if t >= H1 else "T ↑")
    for x in (CXL, CXR):
        card(d, (x - 200, 1000, x + 200, 1100), fill=WHITE, outline=NAVY, r=24, w=4)
        text(d, (x, 1050), Ts, FS, DRED if t >= H1 else INK)
    kp = appear(t, H0 - 0.6, 0.4)
    if kp > 0:
        text(d, (W / 2, 1180), "p so với p ngoài", FS, NAVY, alpha=kp)
        pl = "1,0 lần" if t < H0 else (f"{vn(P2)} lần" if t >= H1 else "p ↑")
        for x, s2 in ((CXL, pl), (CXR, "1,0 lần")):
            card(d, (x - 200, 1230, x + 200, 1330), fill=A(WHITE, kp), outline=A(NAVY, kp), r=24, w=4)
            text(d, (x, 1280), s2, FS, DGREEN if (x == CXL and t >= H1) else INK, alpha=kp)
    if H0 - 0.2 < t < H1 + 0.4:                            # thanh tua nhanh
        p = clamp((t - H0) / (H1 - H0))
        d.rounded_rectangle([140, 1420, 940, 1470], radius=25, fill=(235, 226, 210))
        d.rounded_rectangle([140, 1420, 140 + max(50, 800 * p), 1470], radius=25, fill=ORANGE)
        text(d, (W / 2, 1530), f"phút {int(2 * p)} / 2", FS, NOTE)


# ---------------- canh 3: Dap an + co che ----------------
MECH = 3.4


def s_dapan(img, d, t, sc):
    ka = appear(t, 0.1, 0.4)
    pill(d, "ĐÁP ÁN · Bóng thủng vẫn bẹp", 300, ka)
    # khung trai: mot phan tu dap vao vo, mui ten dai theo nhiet do
    k1 = appear(t, MECH, 0.45)
    if k1 > 0:
        card(d, (40, 380, 1040, 860), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
        for row, (lab, L, Tm) in enumerate((("20 °C", 150, T1), ("80 °C", 270, T2))):
            y = 500 + row * 230
            text(d, (150, y), lab, FS, HOT_D if row else BLUE, alpha=k1)
            d.rectangle([930, y - 90, 960, y + 90], fill=A(NAVY, k1))       # vo bong
            cyc = ((t * math.sqrt(Tm / T1)) % 1.6) / 1.6
            xd = lerp(400, 905, cyc / 0.5) if cyc < 0.5 else lerp(905, 400, (cyc - 0.5) / 0.5)
            arrow(d, (330, y - 55), (330 + L * 1.6, y - 55), A(BLUE, k1), w=8, head=24)
            dot(d, xd, y + 20, 24, A(BLUE, k1))
    # khung duoi: bong thung, khi thoat ra
    k2 = appear(t, 0.6, 0.5)
    if k2 > 0:
        card(d, (40, 900, 1040, 1420), fill=A(WHITE, k2), outline=A(LIGHT, k2), w=3)
        ball(d, 380, 1160, 150, 0.42, phase(t, lambda _: T2), n=8, hole=True, a=k2)
        hx, hy = 380 + 150 * math.cos(-0.35), 1160 + 150 * math.sin(-0.35)
        for j in range(3):
            q = ((t - 0.6) * 0.6 + j / 3) % 1
            dot(d, hx + 160 * q, hy - 80 * q, 12, A(BLUE, k2 * (1 - q)))
        text(d, (800, 1100), "p trong", FS, INK, alpha=k2)
        text(d, (800, 1180), "= p ngoài", FS, INK, alpha=k2)


# ---------------- canh 4: Bay + chua noi duoc ----------------
BX = 2.6                    # dau x vao cau bay
BV = 5.0                    # dau tick dung
BC = 8.0                    # chua noi duoc


def s_bay(img, d, t, sc):
    a1 = appear(t, 0.3, 0.45)
    pill(d, "BẪY", 300, a1, color=DRED)
    ks = clamp((t - BX) / 0.4)
    s0 = "“Hơi nước lọt vào bóng”"
    text(d, (W / 2, 400), s0, 60, mix(INK, GRAY, ks), alpha=a1)
    if ks > 0:
        lw = tw(d, s0, F(60))
        d.line([(W / 2 - lw / 2 - 8, 402), (W / 2 - lw / 2 - 8 + (lw + 16) * ks, 402)], fill=A(DRED, 0.9 * a1), width=6)
        text(d, (W / 2 + lw / 2 + 50, 400), "✗", 80, DRED, alpha=ks * a1)
    if a1 > 0:
        card(d, (40, 470, 1040, 1040), fill=A(WHITE, a1), outline=A(LIGHT, a1), w=3)
        for x, lab, Tm, col in ((290, "20 °C", T1, BLUE), (790, "80 °C", T2, HOT_D)):
            text(d, (x, 540), "kín · " + lab, FS, col, alpha=a1)
            ball(d, x, 760, 150, 0.0, phase(t, lambda _, Tm=Tm: Tm) * 1.3, n=12, a=a1)
            text(d, (x, 970), "12 phân tử", FS, INK, alpha=a1)
    kv = appear(t, BV, 0.45)
    if kv > 0:
        text(d, (W / 2, 1110), "✓ Chỉ nhanh hơn", FS, DGREEN, alpha=kv)
    k4 = appear(t, BC, 0.45)
    if k4 > 0:
        card(d, (40, 1200, 1040, 1340), fill=A(WHITE, k4), outline=A(NAVY, k4), w=5)
        text(d, (W / 2, 1270), "Chưa đo trực tiếp p trong bóng", FS, NAVY, alpha=k4)


# ---------------- canh 5: Chot + THU NGHI (cau chot A-D o khung web) ----------------
END_Q, END_C, END_G = 0.2, 3.0, 2.8


def s_end(img, d, t, sc):
    k0 = appear(t, END_C, 0.5)
    card(d, (50, 290, 1030, 430), fill=A((236, 253, 243), k0), outline=A(GREEN, k0), w=6)
    text(d, (W / 2, 360), "Số phân tử giữ nguyên", 58, DGREEN, alpha=k0)
    k1 = appear(t, END_Q, 0.5)
    card(d, (40, 480, 1040, 1580), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pill(d, "THỬ NGHĨ", 545, k1, color=ORANGE)
    for j, s in enumerate(("Bóng thủng ở 80 °C, bịt lỗ.", "Nguội về 20 °C, V không đổi.", "p trong gấp mấy lần p ngoài?")):
        text(d, (W / 2, 650 + j * 80), s, 58, INK, alpha=k1)
    if k1 > 0:
        Tn = lambda tt: lerp(T2, T1, ease((tt % 4.0) / 4.0))
        ball(d, 540, 1060, 130, 0.42, phase(t, Tn), n=10, a=k1)
        hx, hy = 540 + 130 * math.cos(-0.35), 1060 + 130 * math.sin(-0.35)
        d.rounded_rectangle([hx - 30, hy - 24, hx + 30, hy + 24], radius=8, fill=A(GRAY, k1))   # mieng dan bit lo
    kg = appear(t, END_Q + END_G, 0.5)
    if kg > 0:
        card(d, (110, 1280, 970, 1380), fill=A((255, 247, 237), kg), r=24)
        text(d, (W / 2, 1330), "Lúc bịt: p trong = p ngoài", 56, ORANGE, alpha=kg)
    countdown(d, 1440, t, END_Q + 0.5, sc["T"] - 0.1, k1)


def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.1, "ding"),
            (do["t0"] + D0, "tap"), (do["t0"] + H0, "tap"),
            (da["t0"] + 0.1, "ding"),
            (b["t0"] + 0.3, "buzz"), (b["t0"] + BV, "tap"),
            (e["t0"] + END_Q + 0.1, "open")]


CLIP = dict(id="tn-l12-apsuatdongnang-03", header="VẬT LÍ 12 · MÔ PHỎNG", footer="Áp suất - động năng phân tử khí · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Hai quả bóng bàn bẹp", draw=s_hook, tail=0.3, caps=[
   ("Cùng bẹp như nhau.", 2.5),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Kẹp ngập trong nước.", 2.5),
   ("Khí trong bóng nóng dần.", 2.9),
   ("Bóng kín phồng lại.", 2.5),
   ("Bóng thủng: khí thoát ra.", 2.9)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("Có lỗ: khí thoát ra.", MECH - 0.4),
   ("Bóng kín: phân tử đập mạnh hơn.", 3.0)]),
 dict(key="bay", title="Bẫy và giới hạn", draw=s_bay, tail=0.2, caps=[
   ("Có thêm phân tử không?", BV - 0.4),
   ("Đếm lại: vẫn mười hai.", BC - BV),
   ("Đây là mô phỏng.", 2.8)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.1, caps=[
   ("Dừng lại, tự trả lời.", 9.6)]),
])
