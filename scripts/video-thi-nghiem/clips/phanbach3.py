# Clip: tn-l12-phanbach-03 - Mat Troi: lo nhiet hach tu nhien (ban 1, 02/12/2026, nhom C vi_du)
# Mo phong dung hinh (khong quay that duoc; T11), "Mô phỏng, không theo tỉ lệ" o footer; can lech phong dai co ghi chu.
# So lieu nguyen tu content/thi-nghiem/tn-l12-phanbach-03.json (so_lieu_mau, tham_so, mo_hinh.ghi_chu):
#   loi 1,5·10⁷ K; 26,7 MeV/chu trinh; 8,9·10³⁷ chu trinh/s; 6·10¹¹ kg hidro/s; ~4·10⁹ kg/s hoa nang luong; P = 3,8·10²⁶ W.
# Du doan (khung web): moi giay 6·10¹¹ kg hidro thanh heli -> bao nhieu phan khoi luong do bien thanh nang luong?
#   Dap an: CHUA TOI 1 % (4·10⁹ / 6·10¹¹ ≈ 0,7 %, ca tu suy ghi trong mo_hinh.ghi_chu kho).
#   Hop trong bai (1 doan) chi noi nhiet do loi + mat do/hap dan -> khong tra loi san.
# Bay = hien_tuong_hay_sai[0] "Mat Troi chay nhu lua (hoa hoc voi oxi)": hai khung hinh - lua: nguyen tu sap xep lai /
#   loi Mat Troi: hat nhan doi (4 H -> He). Khong dung bay [1] (nhiet do) vi Thach dau ⭐⭐⭐ cua bai hoi dung cau do.
# THU NGHI (= cau_chot khung, ca tu suy): moi giay loi sinh bao nhieu neutrino? 2 · 8,9·10³⁷ ≈ 1,8·10³⁸.
#   Man chot chi co du kien 8,9·10³⁷ chu trinh/giay; phuong trinh (2 ν moi chu trinh) da chieu o Tien hanh, khong lap lai.
from engine import *
import re

NOTE = (70, 75, 95)
DRED = (185, 28, 28); DGREEN = (10, 110, 50); DPURP = (76, 29, 149)
SUN0 = (253, 186, 116); SUN1 = (249, 115, 22); CORE = (254, 240, 138)
PROT = (220, 38, 38); NEUT = (120, 128, 150); POS = (202, 138, 4); NU = (22, 163, 74)
FS, FM = 58, 56

S_TLOI = "1,5·10⁷ K"; S_H = "6·10¹¹ kg"; S_MAT = "4·10⁹ kg"; S_P = "3,8·10²⁶ W"; S_NCT = "8,9·10³⁷"; S_W = "26,7 MeV"


def _kiem_so():
    import json, os
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l12-phanbach-03.json")))
    h = dict(k["so_lieu_mau"]["hang"])
    assert h["Nhiệt độ lõi"] == S_TLOI and h["Công suất bức xạ"] == S_P and h["Năng lượng mỗi chu trình"] == S_W
    assert h["Số chu trình mỗi giây"] == "≈ " + S_NCT and h["Hiđrô tiêu thụ mỗi giây"] == "≈ " + S_H
    assert "cỡ 4·10⁹ kg" in k["mo_hinh"]["ghi_chu"]
    assert "Ca tự suy cho câu chốt clip" in k["mo_hinh"]["ghi_chu"]
    ts = {x["ky_hieu"]: x for x in k["tham_so"]}
    P, W1 = ts["P"]["gia_tri"], ts["W_1ct"]["gia_tri"]
    n = P / (W1 * 1.6e-13)
    assert abs(n / 1e37 - 8.9) < 0.05                       # 8,9·10³⁷
    assert abs(4 * n * 1.673e-27 / 1e11 - 6.0) < 0.05       # 6·10¹¹ kg
    assert abs(P / 9e16 / 1e9 - 4.2) < 0.1                  # ~4·10⁹ kg/s (Δm = P/c²)
    assert round(4e9 / 6e11 * 100, 1) == 0.7                # tu suy: 0,7 %
    assert round(2 * 8.9, 1) == 17.8                        # tu suy cau chot: 1,8·10³⁸ (khong hien tren man)
_kiem_so()


SUP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹", "0123456789")


def num(d, xy, s, size, color=INK, alpha=1.0, anchor="mm"):
    """Chu co so mu: so mu (ky tu chi so tren trong s) ve bang chu that ~ 72-76 % co goc, nang nua dong (gop y kiem v1)."""
    es = max(55, int(round(size * 0.72)))
    segs = re.split("([⁰¹²³⁴⁵⁶⁷⁸⁹]+)", s)
    parts = [(p.translate(SUP), es, -size * 0.36) if p and p[0] in "⁰¹²³⁴⁵⁶⁷⁸⁹" else (p, size, 0) for p in segs if p]
    tot = sum(tw(d, p, F(z)) for p, z, _ in parts)
    x = xy[0] - tot / 2 if anchor == "mm" else xy[0]
    for p, z, dy in parts:
        text(d, (x, xy[1] + dy), p, z, color, anchor="lm", alpha=alpha); x += tw(d, p, F(z))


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


def sun(d, cx, cy, R, t, a=1.0, core=True):
    for j in range(5, 0, -1):                                  # quang
        rr = R * (1 + 0.06 * j)
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=A((254, 215, 170), a * 0.18))
    n = 18
    for i in range(n):                                         # tia quay cham
        th = 2 * math.pi * i / n + 0.15 * t
        r1, r2 = R * 1.08, R * (1.30 + 0.05 * math.sin(3 * t + i))
        p1 = (cx + r1 * math.cos(th - 0.07), cy + r1 * math.sin(th - 0.07))
        p2 = (cx + r1 * math.cos(th + 0.07), cy + r1 * math.sin(th + 0.07))
        p3 = (cx + r2 * math.cos(th), cy + r2 * math.sin(th))
        d.polygon([p1, p2, p3], fill=A(SUN1, a * 0.85))
    d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=A(SUN0, a), outline=A(SUN1, a), width=8)
    if core:
        rc = R * 0.36 * (1 + 0.03 * math.sin(4 * t))
        d.ellipse([cx - rc, cy - rc, cx + rc, cy + rc], fill=A(CORE, a), outline=A(ORANGE, a), width=5)


def ball(d, x, y, r, col, a=1.0):
    d.ellipse([x - r, y - r, x + r, y + r], fill=A(col, a), outline=A(NAVY, a), width=3)


def helium(d, x, y, a=1.0, r=30):
    for (dx, dy), col in zip(((-18, -18), (18, 18), (18, -18), (-18, 18)), (NEUT, NEUT, PROT, PROT)):
        ball(d, x + dx, y + dy, r, col, a)


# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    sc_ = lerp(0.8, 1.0, ease(t / 2.0))
    sun(d, W / 2, 720, 290 * sc_, t)
    text(d, (W / 2, 720), "lõi", FS, NAVY)
    num(d, (W / 2, 1140), "Lõi ≈ " + S_TLOI, 72, NAVY)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1210 + (1 - a) * 40
    card(d, (40, y0, 1040, y0 + 470), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, "DỰ ĐOÁN", y0 + 58, a, color=PURPLE)
    num(d, (W / 2, y0 + 155), "Mỗi giây " + S_H + " hiđrô", 72, INK, alpha=a)
    text(d, (W / 2, y0 + 240), "thành heli. Bao nhiêu phần", 58, INK, alpha=a)
    text(d, (W / 2, y0 + 310), "khối lượng ấy thành năng lượng?", 58, INK, alpha=a)
    countdown(d, y0 + 370, t, M[1] + 0.3, sc["T"] - 0.1, a)


# ---------------- canh 2: Tien hanh ----------------
C0, C1 = 0.6, 2.0          # 4 H hoi tu
EQ = 2.4                   # phuong trinh + chu thich
BAL = 4.6                  # can
PER = 8.0                  # moi giay
RX, RY = 540, 600


def reaction(d, t, a):
    k = ease((t - C0) / (C1 - C0))
    if t < C1:
        for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
            x = lerp(RX + sx * 260, RX + sx * 18, k); y = lerp(RY + sy * 190, RY + sy * 18, k)
            ball(d, x, y, 30, PROT, a)
        return
    f = clamp((t - C1) / 0.6)
    if f < 1:
        rr = 60 + 260 * f
        d.ellipse([RX - rr, RY - rr, RX + rr, RY + rr], fill=A(YELLOW, a * 0.55 * (1 - f)))
    helium(d, RX, RY, a)
    u = (t - C1) % 2.4 / 2.4                                  # hat bay ra (lap, de hinh khong dung yen)
    for ang, col, r in ((-2.4, POS, 16), (0.75, POS, 16), (-0.75, NU, 12), (2.4, NU, 12)):
        dist = 90 + 260 * u
        ball(d, RX + dist * math.cos(ang), RY + dist * math.sin(ang), r, col, a * (1 - 0.6 * u))


def balance(d, t, a):
    th = math.radians(6) * ease((t - BAL - 0.3) / 0.8)        # lech phong dai
    px, py, L = 540, 470, 300
    d.polygon([(px, py), (px - 40, 860), (px + 40, 860)], fill=A(NAVY, a))
    xl, yl = px - L * math.cos(th), py + L * math.sin(th)
    xr, yr = px + L * math.cos(th), py - L * math.sin(th)
    d.line([(xl, yl), (xr, yr)], fill=A(NAVY, a), width=12)
    for x, y in ((xl, yl), (xr, yr)):
        d.line([(x, y), (x - 90, y + 170)], fill=A(NAVY, a), width=3); d.line([(x, y), (x + 90, y + 170)], fill=A(NAVY, a), width=3)
        d.rounded_rectangle([x - 120, y + 170, x + 120, y + 186], radius=8, fill=A(NAVY, a))
    for j in range(4): ball(d, xl - 81 + j * 54, yl + 142, 26, PROT, a)
    helium(d, xr, yr + 122, a, r=26)
    text(d, (xl, yl + 250), "4 H", FS, DRED, alpha=a)
    text(d, (xr, yr + 250), "He", FS, NAVY, alpha=a)


def s_do(img, d, t, sc):
    ar = 1 - appear(t, BAL - 0.4, 0.4)
    if ar > 0: reaction(d, t, ar)
    ab = appear(t, BAL, 0.45)
    if ab > 0: balance(d, t, ab)
    k = appear(t, EQ, 0.45)
    if k > 0:
        text(d, (W / 2, 1000), "4 H → He + 2 e⁺ + 2 ν + " + S_W, 58, INK, alpha=k)
        text(d, (300, 1085), "● e⁺ positron", FM, POS, alpha=k)
        text(d, (780, 1085), "● ν neutrino", FM, NU, alpha=k)
    kp = appear(t, PER, 0.45)
    if kp > 0:
        card(d, (60, 1160, 1020, 1420), fill=A(WHITE, kp), outline=A(ORANGE, kp), w=5)
        num(d, (W / 2, 1240), S_NCT + " chu trình mỗi giây", 72, DRED, alpha=kp)
        num(d, (W / 2, 1345), "Mặt Trời toả " + S_P, 72, NAVY, alpha=kp)


# ---------------- canh 3: Dap an + rut ra ----------------
BARS, MECH = 2.3, 5.0


def s_dapan(img, d, t, sc):
    ka = appear(t, 0.1, 0.4)
    pill(d, "ĐÁP ÁN · Chưa tới 1 %", 300, ka)
    k1 = appear(t, BARS, 0.45)
    if k1 > 0:
        card(d, (40, 370, 1040, 900), fill=A(WHITE, k1), outline=A(GREEN, k1), w=5)
        num(d, (90, 440), "Vào: " + S_H + " hiđrô", 72, DRED, alpha=k1, anchor="lm")
        d.rounded_rectangle([90, 490, 990, 550], radius=14, fill=A(PROT, k1))
        text(d, (90, 630), "Ra: heli", FS, NAVY, anchor="lm", alpha=k1)
        d.rounded_rectangle([90, 680, 984, 740], radius=14, fill=A(NEUT, k1))
        # mau hut 0,7 % (6 px / 900 px) tach ra, bay len thanh anh sang
        u = ((t - BARS) % 1.6) / 1.6
        d.rectangle([984 + 8 * u, 680 - 120 * u, 990 + 8 * u, 740 - 120 * u], fill=A(YELLOW, k1 * (1 - u)))
        num(d, (90, 830), "Hụt ≈ " + S_MAT + " (≈ 0,7 %)", 72, ORANGE, alpha=k1, anchor="lm")
    k2 = appear(t, MECH, 0.5)
    if k2 > 0:
        card(d, (40, 940, 1040, 1300), fill=A(WHITE, k2), outline=A(ORANGE, k2), w=5)
        sun(d, 160, 1120, 80, t, k2, core=False)
        for j in range(3):                                     # anh sang toa ra
            x = 270 + ((t - MECH) * 120 + j * 70) % 190
            arrow(d, (x, 1120), (x + 70, 1120), A(ORANGE, k2), w=7, head=18)
        text(d, (770, 1070), "Hụt → năng lượng", FS, NAVY, alpha=k2)
        num(d, (770, 1175), S_P, 72, DRED, alpha=k2)


# ---------------- canh 4: Bay ----------------
BOT, BR, OK = 3.0, 6.4, 8.6


def strike(d, y, s, size, ks, alpha):
    text(d, (W / 2, y), s, size, mix(INK, GRAY, ks), alpha=alpha)
    if ks > 0:
        lw = tw(d, s, F(size))
        d.line([(W / 2 - lw / 2 - 8, y + 2), (W / 2 - lw / 2 - 8 + (lw + 16) * ks, y + 2)], fill=A(DRED, 0.9 * alpha), width=6)
        if ks >= 1: text(d, (W / 2 + lw / 2 + 50, y), "✗", 64, DRED, alpha=alpha)


CARB = (40, 40, 48); OXY = (37, 99, 235)


def s_bay(img, d, t, sc):
    a1 = appear(t, 0.3, 0.45)
    pill(d, "BẪY", 300, a1, color=DRED)
    strike(d, 395, "“Mặt Trời cháy như lửa”", 60, clamp((t - BR) / 0.4), a1)
    card(d, (40, 450, 1040, 860), fill=A(WHITE, a1), outline=A(ORANGE, a1), w=5)
    if a1 > 0:   # lua: C + O2 -> CO2, cung cac qua bong, chi xep lai
        text(d, (W / 2, 505), "Lửa: nguyên tử xếp lại", FS, ORANGE, alpha=a1)
        u = ease(((t - 0.3) % 3.0) / 1.5) if ((t - 0.3) % 3.0) < 1.5 else 1.0
        ball(d, lerp(230, 540, u), 690, 34, CARB, a1)
        ball(d, lerp(700, 470, u), 690, 30, OXY, a1); ball(d, lerp(760, 610, u), 690, 30, OXY, a1)
    a2 = appear(t, BOT, 0.45)
    if a2 > 0:
        card(d, (40, 900, 1040, 1310), fill=A(WHITE, a2), outline=A(DGREEN, a2), w=5)
        text(d, (W / 2, 955), "Lõi: hạt nhân đổi", FS, DGREEN, alpha=a2)
        tt = t - BOT - 0.3                                     # chay MOT lan roi giu khung He (gop y kiem v1)
        k = ease(tt / 1.2)
        if tt < 1.2:
            for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                ball(d, lerp(540 + sx * 200, 540 + sx * 18, k), lerp(1140 + sy * 80, 1140 + sy * 18, k), 28, PROT, a2)
        else:
            g = 6 + 4 * math.sin(4 * t)
            d.ellipse([540 - 60 - g, 1140 - 60 - g, 540 + 60 + g, 1140 + 60 + g], fill=A(YELLOW, a2 * 0.35))
            helium(d, 540, 1140, a2, r=28)
            text(d, (800, 1140), "He", FS, NAVY, alpha=a2)
    ko = appear(t, OK, 0.45)
    if ko > 0:
        d.rounded_rectangle([46, 906, 1034, 1304], radius=30, outline=A(DGREEN, ko), width=9)
        text(d, (W / 2, 1390), "✓ Nhiệt hạch", 60, DGREEN, alpha=ko)


# ---------------- canh 5: Chot + THU NGHI ----------------
END_Q, END_C, END_G = 0.2, 2.4, 4.6


def s_end(img, d, t, sc):
    k0 = appear(t, END_C, 0.5)
    card(d, (50, 262, 1030, 450), fill=A((236, 253, 243), k0), outline=A(GREEN, k0), w=6)
    text(d, (W / 2, 356), "Khối lượng hụt → năng lượng", 60, DGREEN, alpha=k0)
    k1 = appear(t, END_Q, 0.5)
    card(d, (40, 480, 1040, 1590), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pill(d, "THỬ NGHĨ", 545, k1, color=ORANGE)
    for j, s in enumerate(("Mỗi giây lõi Mặt Trời sinh", "bao nhiêu neutrino?")):
        text(d, (W / 2, 650 + j * 80), s, 60, INK, alpha=k1)
    if k1 > 0:
        sun(d, W / 2, 1000, 150, t, k1)
        for j in range(8):                                     # neutrino bay ra (khong dem duoc so)
            ang = j * math.pi / 4 + 0.4
            dist = 160 + ((t * 120 + j * 37) % 120)
            ball(d, W / 2 + dist * math.cos(ang), 1000 + dist * 0.8 * math.sin(ang), 11, NU, k1)
    kg = appear(t, END_G, 0.5)
    if kg > 0:
        card(d, (90, 1230, 990, 1350), fill=A((255, 247, 237), kg), r=24)
        num(d, (W / 2, 1295), S_NCT + " chu trình mỗi giây", 72, ORANGE, alpha=kg)
    countdown(d, 1420, t, END_Q + 0.5, sc["T"] - 0.1, k1)


def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.1, "ding"),
            (do["t0"] + C1, "tap"), (do["t0"] + BAL, "tap"), (do["t0"] + PER, "tap"),
            (da["t0"] + 0.1, "ding"),
            (b["t0"] + 0.3, "buzz"), (b["t0"] + OK, "tap"),
            (e["t0"] + END_Q + 0.1, "open")]


CLIP = dict(id="tn-l12-phanbach-03", header="VẬT LÍ 12 · MÔ PHỎNG", footer="Mô phỏng, không theo tỉ lệ · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Mặt Trời", draw=s_hook, tail=0.3, caps=[
   ("Mặt Trời toả nhiệt từ lõi.", 2.8),
   ("Dừng lại, tự đoán.", 5.8)]),
 dict(key="do", title="Trong lõi", draw=s_do, tail=0.4, caps=[
   ("Bốn hạt nhân H hợp lại.", BAL - 0.4),
   ("Cân hai bên (lệch phóng đại).", PER - BAL),
   ("Lặp lại rất nhiều lần.", 3.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.4, caps=[
   ("So khối lượng vào và ra.", MECH - 0.4),
   ("Phần hụt toả ra ngoài.", 3.6)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Lửa chỉ xếp lại.", BOT - 0.4),
   ("Lõi tạo hạt nhân mới.", BR - BOT),
   ("Lõi không đốt bằng oxi.", 3.6)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.1, caps=[
   ("Dừng lại, tự trả lời.", 8.4)]),
])
