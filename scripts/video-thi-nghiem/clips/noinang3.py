# Clip: tn-l12-noinang-03 - May Joule: qua nang roi quay canh khuay lam nong nuoc (ban 1, 02/12/2026, nhom C vi_du)
# Mo phong dung hinh (thi nghiem lich su, khong quay that duoc; T11), khong theo ti le.
# Du doan (khung web): cung h = 2 m, cung 0,4 kg nuoc. Cach 1: qua 20 kg tha 10 lan; Cach 2: qua 10 kg tha 20 lan.
#   Cach nao lam nuoc nong hon? -> NHU NHAU (cung A = n.M.g.h = 3 920 J -> cung dt = 2,25 K).
#   Cach 1 = hang n = 10 cua so_lieu_mau (3 920 J, 2,25 K). Cach 2 = ca tu suy (ghi trong ghi_chu kho):
#   dt = 0,96.A/(m.c) = 0,96.3920/(0,4.4180) = 2,2507 -> 2,25 K.
#   Hop trong bai noi "cong gap doi thi dt gap doi" va bang theo n (M co dinh) -> khong tra loi san ca doi M lan n.
# Bay = hien_tuong_hay_sai[0]: "nuoc nong vi nhan nhiet luong tu canh khuay" -> hai khung: vat nong hon (nhiet) / canh day nuoc (cong).
# Chua noi duoc = khong_chung_minh[0] (chi do duoc bien thien noi nang).
# THU NGHI (= cau_chot khung web, ca tu suy): Cach 1 nhung binh 1,2 kg nuoc -> dt? = 0,96.3920/(1,2.4180) = 0,750 -> 0,75 K.
#   Dap so khong hien trong clip; khong trung so bang trong bai (1,13 / 2,25 / 3,38 / 4,50).
from engine import *

NOTE = (70, 75, 95)
DRED = (185, 28, 28); DGREEN = (10, 110, 50); DPURP = (76, 29, 149)
WATER0 = (191, 219, 254); WATER1 = (254, 215, 170)
WOOD = (150, 95, 45)
FS, FM = 58, 56

H_ROI, M_NUOC, G = 2.0, 0.4, 9.8
CASES = ((20, 10), (10, 20))      # (M kg, n lan)
A_J = 3920
DT = 2.25
M_CHOT = 1.2


def _kiem_so():
    import json, os
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l12-noinang-03.json")))
    ts = {x["ky_hieu"]: x for x in k["tham_so"]}
    assert ts["h"]["mac_dinh"] == H_ROI and ts["m"]["gia_tri"] == M_NUOC and ts["g"]["gia_tri"] == G
    c = ts["c"]["gia_tri"]
    for M, n in CASES:
        assert ts["M"]["min"] <= M <= ts["M"]["max"] and ts["n"]["min"] <= n <= ts["n"]["max"]
        assert abs(n * M * G * H_ROI - A_J) < 1e-6
        assert round(0.96 * A_J / (M_NUOC * c), 2) == DT
    hang = {r[0]: r for r in k["so_lieu_mau"]["hang"]}
    assert hang[10][1] == A_J and hang[10][2] == DT
    assert round(0.96 * A_J / (M_CHOT * c), 2) == 0.75
    assert "Ca tự suy cho câu chốt clip" in k["so_lieu_mau"]["ghi_chu"]
_kiem_so()


def vn(x, nd=2): return f"{x:.{nd}f}".replace(".", ",")


def pill(d, s, y, a, color=NAVY, size=FM, cx=W / 2):
    if a <= 0: return
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, y - 40, cx + pw / 2, y + 40), fill=A(color, a), r=38)
    text(d, (cx, y), s, size, WHITE, alpha=a)


def countdown(d, y, t, tc, tend, a=1.0):
    if t <= tc: return
    p = clamp((t - tc) / (tend - tc))
    d.rounded_rectangle([110, y, 970, y + 70], radius=35, fill=A((237, 233, 254), a))
    if p < 1: d.rounded_rectangle([110, y, 110 + max(70, 860 * (1 - p)), y + 70], radius=35, fill=A(DPURP, a))


# ---------------- may Joule ----------------
FLOOR = 1060
W_TOP = 600


def paddle(d, cx, y, phi, hw=78, a=1.0):
    c = math.cos(phi); w = hw * abs(c)
    col = NAVY if c >= 0 else (90, 96, 120)
    d.rectangle([cx - w, y - 12, cx + w, y + 12], fill=A(col, a))


def rig(d, cx, side, M, drop, phi, heat, a=1.0):
    """side=-1: rong roc ben trai, +1: ben phai. drop 0..1: vi tri qua nang trong lan roi hien tai. heat 0..1."""
    px = cx + side * 180
    s = 92 if M >= 20 else 66
    d.line([(60 if side < 0 else 540, FLOOR + 6), (540 if side < 0 else 1020, FLOOR + 6)], fill=A(NAVY, a), width=6)
    # khung: dam ngang + tru
    d.rectangle([min(cx, px) - 10, 456, max(cx, px) + 10, 472], fill=A(WOOD, a))
    d.rectangle([px - side * 6 - 6, 456, px - side * 6 + 6, 540], fill=A(WOOD, a))
    # binh nuoc cach nhiet
    d.rounded_rectangle([cx - 140, 760, cx + 140, 1050], radius=14, fill=A((226, 232, 240), a))
    d.rectangle([cx - 128, 800, cx + 128, 1040], fill=A(mix(WATER0, WATER1, heat), a))
    d.rounded_rectangle([cx - 140, 760, cx + 140, 1050], radius=14, outline=A(NAVY, a), width=5)
    for y in (850, 950):                                   # vach chan
        d.rectangle([cx - 128, y, cx - 108, y + 50], fill=A(GRAY, a)); d.rectangle([cx + 108, y, cx + 128, y + 50], fill=A(GRAY, a))
    # truc + canh khuay
    d.rectangle([cx - 6, 472, cx + 6, 1010], fill=A(NAVY, a))
    paddle(d, cx, 880, phi, a=a); paddle(d, cx, 980, phi + 0.6, a=a)
    # trong quan day
    d.rectangle([cx - 26, 520, cx + 26, 566], fill=A((200, 160, 100), a), outline=A(WOOD, a), width=3)
    # rong roc + day
    d.ellipse([px - 26, 534, px + 26, 586], outline=A(NAVY, a), width=6)
    d.line([(cx + side * 26, 534), (px, 534)], fill=A(INK, a), width=4)
    wy = lerp(W_TOP, FLOOR - s, drop)
    xw = px + side * 20
    d.line([(xw, 560), (xw, wy)], fill=A(INK, a), width=4)
    d.rectangle([xw - s / 2, wy, xw + s / 2, wy + s], fill=A((71, 85, 105), a), outline=A(NAVY, a), width=4)
    # nhiet ke (trong nuoc)
    tx = cx - side * 96
    d.rounded_rectangle([tx - 13, 640, tx + 13, 1010], radius=12, fill=A(WHITE, a), outline=A(NAVY, a), width=4)
    top = lerp(900, 680, heat)
    d.rectangle([tx - 6, top, tx + 6, 1000], fill=A(RED, a))
    d.ellipse([tx - 24, 990, tx + 24, 1038], fill=A(RED, a), outline=A(NAVY, a), width=3)


RUN0, RUN1 = 0.6, 6.0


def state(t, n):
    """vi tri qua nang trong lan roi hien tai, goc canh khuay, ti le cong da truyen."""
    p = clamp((t - RUN0) / (RUN1 - RUN0))
    k = p * n
    i = min(int(k), n - 1) if p < 1 else n - 1
    f = k - i if p < 1 else 1.0
    drop = clamp(f / 0.85)                    # 85% thoi gian roi, 15% cuon day len (qua nang ve tren)
    if f > 0.85: drop = 1 - ease((f - 0.85) / 0.15)
    fallen = (i + clamp(f / 0.85)) * 1.0
    return drop, fallen * 7.5, p


def two_rigs(d, t, run=False, a=1.0):
    for (M, n), cx, side in zip(CASES, (270, 810), (-1, 1)):
        if run: drop, phi, heat = state(t, n)
        else: drop, phi, heat = 0.0, 0.3 + 1.2 * t, 0.0      # canh khuay quay nhe (hook khong dung yen)
        rig(d, cx, side, M, drop, phi, heat, a)


def labels(d, a=1.0):
    for (M, n), cx, j in zip(CASES, (270, 810), (1, 2)):
        text(d, (cx, 1120), f"Cách {j}", FS, PURPLE, alpha=a)
        text(d, (cx, 1190), f"{M} kg · {n} lần", FS, INK, alpha=a)


# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    text(d, (W / 2, 320), "Rơi h = 2 m · nước 0,4 kg", FS, NAVY)
    two_rigs(d, t)
    labels(d)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1250 + (1 - a) * 40
    card(d, (50, y0, 1030, y0 + 330), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, "DỰ ĐOÁN", y0 + 58, a, color=PURPLE)
    text(d, (W / 2, y0 + 150), "Cách nào làm nước nóng hơn?", 60, INK, alpha=a)
    countdown(d, y0 + 225, t, M[1] + 0.3, sc["T"] - 0.1, a)


# ---------------- canh 2: Tien hanh ----------------
RES = 6.3


def s_do(img, d, t, sc):
    text(d, (W / 2, 320), "Rơi h = 2 m · nước 0,4 kg", FS, NAVY)
    two_rigs(d, t, run=True)
    labels(d)
    k = appear(t, RES, 0.45)
    if k > 0:
        for cx in (270, 810):
            card(d, (cx - 225, 1250, cx + 225, 1360), fill=A(WHITE, k), outline=A(RED, k), r=26, w=5)
            text(d, (cx, 1305), "Δt = " + vn(DT) + " K", 62, DRED, alpha=k)
        text(d, (W / 2, 1430), "Δt: độ tăng nhiệt độ nước", FM, NAVY, alpha=k)


# ---------------- canh 3: Dap an + rut ra ----------------
MECH = 5.0
random.seed(3)
JIT = [(random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(0, 6.28), random.uniform(1.5, 3.0)) for _ in range(9)]


def s_dapan(img, d, t, sc):
    ka = appear(t, 0.1, 0.4)
    pill(d, "ĐÁP ÁN · Như nhau", 300, ka)
    text(d, (W / 2, 400), "Δt = " + vn(DT) + " K", FS, DRED, alpha=ka)
    k1 = appear(t, 2.3, 0.45)
    if k1 > 0:
        card(d, (40, 460, 1040, 880), fill=A(WHITE, k1), outline=A(GREEN, k1), w=5)
        text(d, (W / 2, 520), "Công A = n·M·g·h", FS, NAVY, alpha=k1)
        for j, (M, n) in enumerate(CASES):
            y = 615 + j * 95
            dot(d, 110, y, 38, A(PURPLE, k1)); text(d, (110, y), str(j + 1), 58, WHITE, alpha=k1)
            text(d, (590, y), f"{n} · {M} · 9,8 · 2 = 3 920 J", FS, INK, alpha=k1)
        text(d, (W / 2, 820), "n: số lần · g = 9,8 m/s²", FS, NAVY, alpha=k1)
    k2 = appear(t, MECH, 0.5)
    if k2 > 0:
        card(d, (40, 910, 1040, 1370), fill=A(WHITE, k2), outline=A(LIGHT, k2), w=3)
        text(d, (270, 965), "có hướng", FS, BLUE, alpha=k2)
        text(d, (810, 965), "hỗn loạn", FS, DRED, alpha=k2)
        sh = 40 * ((t - MECH) % 1.2) / 1.2
        for j in range(4):                            # lop nuoc truot theo canh: mui ten song song
            y = 1040 + j * 70
            arrow(d, (120 + sh, y), (380 + sh, y), A(BLUE, k2), w=7, head=20)
        arrow(d, (470, 1140), (610, 1140), A(NAVY, k2), w=9, head=26)
        for jx, jy, ph, sp in JIT:                    # phan tu chay loan, nhanh
            x = 810 + 150 * jx + 18 * math.sin(sp * (t - MECH) * 3 + ph)
            y = 1140 + 120 * jy + 18 * math.cos(sp * (t - MECH) * 3 + ph * 1.3)
            ang = ph + (t - MECH) * sp
            arrow(d, (x, y), (x + 55 * math.cos(ang), y + 55 * math.sin(ang)), A(DRED, k2), w=6, head=16)
        text(d, (W / 2, 1325), "Nội năng nước tăng", FS, DGREEN, alpha=k2)


# ---------------- canh 4: Bay ----------------
BOT, BR, OK = 3.0, 6.4, 8.6


def strike(d, y, s, size, ks, alpha):
    text(d, (W / 2, y), s, size, mix(INK, NAVY, ks), alpha=alpha)
    if ks > 0:
        lw = tw(d, s, F(size))
        d.line([(W / 2 - lw / 2 - 8, y + 2), (W / 2 - lw / 2 - 8 + (lw + 16) * ks, y + 2)], fill=A(DRED, 0.9 * alpha), width=4)
        if ks >= 1: text(d, (W / 2 + lw / 2 + 50, y), "✗", 64, DRED, alpha=alpha)


def small_tank(d, cx, y0, y1, a):
    d.rounded_rectangle([cx - 170, y0, cx + 170, y1], radius=12, fill=A((226, 232, 240), a))
    d.rectangle([cx - 158, y0 + 40, cx + 158, y1 - 10], fill=A(WATER0, a))
    d.rounded_rectangle([cx - 170, y0, cx + 170, y1], radius=12, outline=A(NAVY, a), width=5)


def s_bay(img, d, t, sc):
    a1 = appear(t, 0.3, 0.45)
    pill(d, "BẪY", 300, a1, color=DRED)
    strike(d, 395, "“Cánh khuấy truyền nhiệt”", 60, clamp((t - BR) / 0.4), a1)
    # khung tren: vat nong hon nuoc -> NHIET
    card(d, (40, 450, 1040, 860), fill=A(WHITE, a1), outline=A(ORANGE, a1), w=5)
    if a1 > 0:
        cx = 330
        small_tank(d, cx, 560, 790, a1)
        d.rounded_rectangle([cx - 22, 500, cx + 22, 760], radius=10, fill=A((239, 68, 68), a1))   # thanh nong
        for j, yy in enumerate((620, 690)):
            for s in (-1, 1):
                ph = ((t * 1.2 + j * 0.5) % 1.0)
                x0 = cx + s * (40 + 70 * ph)
                arrow(d, (x0, yy), (x0 + s * 50, yy), A(ORANGE, a1 * (1 - ph * 0.6)), w=6, head=16)
        text(d, (760, 615), "Vật nóng hơn", FS, ORANGE, alpha=a1)
        text(d, (760, 705), "→ nhiệt", FS, ORANGE, alpha=a1)
    # khung duoi: canh khuay bang nhiet do nuoc -> CONG
    a2 = appear(t, BOT, 0.45)
    if a2 > 0:
        card(d, (40, 900, 1040, 1310), fill=A(WHITE, a2), outline=A(BLUE, a2), w=5)
        cx = 330
        small_tank(d, cx, 1010, 1240, a2)
        d.rectangle([cx - 6, 950, cx + 6, 1220], fill=A(NAVY, a2))
        phi = (t - BOT) * 5
        paddle(d, cx, 1130, phi, hw=110, a=a2)
        sgn = 1 if math.sin(phi) >= 0 else -1
        arrow(d, (cx - 60 * sgn, 1185), (cx + 70 * sgn, 1185), A(BLUE, a2), w=7, head=20)
        text(d, (760, 1065), "Cánh đẩy nước", FS, BLUE, alpha=a2)
        text(d, (760, 1155), "→ công", FS, BLUE, alpha=a2)
    k = appear(t, OK, 0.45)
    if k > 0:
        d.rounded_rectangle([46, 906, 1034, 1304], radius=30, outline=A(DGREEN, k), width=9)
        text(d, (W / 2, 1390), "✓ Nước nhận công", 62, DGREEN, alpha=k)


# ---------------- canh 5: Chot + THU NGHI ----------------
END_Q, END_C, END_G = 0.2, 2.4, 4.6


def s_end(img, d, t, sc):
    k0 = appear(t, END_C, 0.5)
    card(d, (50, 262, 1030, 450), fill=A((236, 253, 243), k0), outline=A(GREEN, k0), w=6)
    text(d, (W / 2, 315), "Công làm nóng nước", 60, DGREEN, alpha=k0)
    text(d, (W / 2, 395), "y như nhiệt lượng", 60, DGREEN, alpha=k0)
    k1 = appear(t, END_Q, 0.5)
    card(d, (40, 480, 1040, 1590), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pill(d, "THỬ NGHĨ", 545, k1, color=ORANGE)
    for j, s in enumerate(("Cách 1, nhưng bình 1,2 kg nước.", "Δt bằng bao nhiêu?")):
        text(d, (W / 2, 650 + j * 80), s, 60, INK, alpha=k1)
    if k1 > 0:      # binh to hon (3 lan nuoc), nhiet ke dau hoi; khong ve muc cot nhiet ke
        cx = 400
        d.rounded_rectangle([cx - 230, 820, cx + 230, 1200], radius=14, fill=A((226, 232, 240), k1))
        d.rectangle([cx - 218, 850, cx + 218, 1190], fill=A(WATER0, k1))
        d.rounded_rectangle([cx - 230, 820, cx + 230, 1200], radius=14, outline=A(NAVY, k1), width=5)
        d.rectangle([cx - 6, 790, cx + 6, 1160], fill=A(NAVY, k1))
        phi = (t - END_Q) * 3
        paddle(d, cx, 980, phi, hw=120, a=k1); paddle(d, cx, 1100, phi + 0.6, hw=120, a=k1)
        tx = 820
        d.rounded_rectangle([tx - 15, 820, tx + 15, 1170], radius=12, fill=A(WHITE, k1), outline=A(NAVY, k1), width=4)
        d.ellipse([tx - 28, 1150, tx + 28, 1206], fill=A(RED, k1), outline=A(NAVY, k1), width=3)
        text(d, (tx + 80, 960), "?", 96, DRED, alpha=k1)
    kg = appear(t, END_G, 0.5)
    if kg > 0:
        card(d, (110, 1300, 970, 1410), fill=A((255, 247, 237), kg), r=24)
        text(d, (W / 2, 1355), "Lúc nãy: 0,4 kg → 2,25 K", FS, ORANGE, alpha=kg)
    countdown(d, 1460, t, END_Q + 0.5, sc["T"] - 0.1, k1)


def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.1, "ding"),
            (do["t0"] + RUN0, "tap"), (do["t0"] + RES, "tap"),
            (da["t0"] + 0.1, "ding"),
            (b["t0"] + 0.3, "buzz"), (b["t0"] + OK, "tap"),
            (e["t0"] + END_Q + 0.1, "open")]


CLIP = dict(id="tn-l12-noinang-03", header="VẬT LÍ 12 · MÔ PHỎNG", footer="Mô phỏng, không theo tỉ lệ · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Máy Joule", draw=s_hook, tail=0.3, caps=[
   ("Quả nặng rơi, quay cánh khuấy.", 2.8),
   ("Dừng lại, tự đoán.", 5.8)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.4, caps=[
   ("Không đun, chỉ thả quả nặng.", 3.0),
   ("Cách 2 thả nhanh gấp đôi.", 2.9),
   ("Đọc hai nhiệt kế.", 3.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.4, caps=[
   ("Cùng công, cùng độ nóng.", MECH - 0.4),
   ("Lớp nước cọ xát nhau.", 4.0)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Nhiệt cần vật nóng hơn.", BOT - 0.4),
   ("Cánh cùng nhiệt độ với nước.", BR - BOT),
   ("Cánh đẩy nước là công.", 3.6)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.1, caps=[
   ("Dừng lại, tự trả lời.", 8.4)]),
])
