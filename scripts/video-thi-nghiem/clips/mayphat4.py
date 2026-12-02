# Clip: tn-l12-mayphatdien-04 - Mo hinh duong day dai: den mo; qua may tang ap - ha ap: den sang (ban 1, 2/12/2026, nhom B vi_du)
# Kho loai "vi_du": clip la MO PHONG dung hinh (thay duyet, ngoai le T11).
# So lieu: kho content/thi-nghiem/tn-l12-mayphatdien-04.json cho nguon 12 V, den 12 V - 5 W, hai cuon day 20 m "vai om".
#   Ca tu suy (ghi mo_hinh.ghi_chu cua kho): R_day = 10 Ω (2 cuon x 5 Ω), den coi R = 12²/5 = 28,8 Ω khong doi, may 1:4 va 4:1 li tuong.
#   Khong may: I = 12/38,8 = 0,31 A ; U_den = 8,9 V ; sut ap day 3,1 V.
#   Co may: U day 48 V ; tai quy doi 28,8.16 = 460,8 Ω ; I day = 48/470,8 = 0,10 A ; sut ap day 1,0 V ; 47 V toi may ha ap ; U_den = 11,7 V.
# Du doan (khac Cau 5 "tang U 10 lan -> hao phi?" va bang 250-5000 V cua bai): them may tang ap + ha ap, den sang the nao?
#   Dap an: gan bang luc noi day ngan. Khong ve nut A-D (K10).
# Bay = hien_tuong_hay_sai[0] "tang dien ap thi hao phi tang" -> hai day 12 V / 48 V, day 48 V mat hon. (mayphat3 da dung bay
#   "tang ap thi tang cong suat" -> khong lap.)
# Chua noi duoc = khong_chung_minh[0]: may bien ap coi li tuong.
# THU NGHI (= cau_chot khung web): I day 0,31 A -> 0,10 A, R giu nguyen -> hao phi giam (0,31/0,10)² ≈ 9,6 lan (gan 10; so chua lam tron ≈ 9,2) (0,96 W -> 0,10 W).
#   Nhieu 16 lan = ap k² voi k = 4 khi P truyen di KHONG giu nguyen. Dap so khong hien tren man (khong chieu so W).
from engine import *

DRED = (185, 28, 28); DGREEN = (21, 110, 55); DPURP = (76, 29, 149); NOTE = (70, 75, 95)
COPPER = (180, 110, 50); HOTW = (239, 68, 68); CORE = (120, 125, 140)
FS = 58
U0, RD, RL, K = 12.0, 10.0, 12.0 ** 2 / 5, 4
I_A = U0 / (RL + RD); UL_A = I_A * RL
I_B = U0 * K / (RL * K * K + RD)          # dong tren day khi co may
UL_B = I_B * RL * K                        # dien ap den (thu cap may ha ap)


def _kiem_so():
    import json
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l12-mayphatdien-04.json")))
    s = json.dumps(k, ensure_ascii=False)
    assert "12 V – 5 W" in s and "Nguồn xoay chiều 12 V" in s and "20 m" in s
    assert round(I_A, 2) == 0.31 and round(UL_A, 1) == 8.9 and round(I_A * RD, 1) == 3.1
    assert round(I_B, 2) == 0.10 and round(UL_B, 1) == 11.7 and round(I_B * RD, 1) == 1.0 and round(U0 * K - I_B * RD) == 47
    assert 9.0 < (I_A / I_B) ** 2 < 9.7 and "Ca tự suy cho clip" in k["mo_hinh"]["ghi_chu"]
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


def lamp(d, cx, cy, b, a=1.0):
    if b > 0.02:
        for j in range(6, 0, -1):
            r = 48 + 95 * b * b * j / 6
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=A(YELLOW, a * 0.2 * b * b))
    d.ellipse([cx - 46, cy - 46, cx + 46, cy + 46], fill=A(mix((235, 235, 225), (254, 240, 138), b), a), outline=A(NAVY, a), width=5)
    d.line([(cx - 18, cy + 10), (cx - 8, cy - 14), (cx, cy + 10), (cx + 8, cy - 14), (cx + 18, cy + 10)], fill=A(mix(GRAY, ORANGE, b), a), width=4)


def coil(d, x0, x1, y, heat, a=1.0, n=9):
    col = mix(COPPER, HOTW, heat)
    step = (x1 - x0) / n
    for i in range(n):
        cx = x0 + step * (i + 0.5)
        d.ellipse([cx - step * 0.65, y - 34, cx + step * 0.65, y + 34], outline=A(col, a), width=6)


def xfmr(d, x0, y0, y1, a=1.0):
    """may bien ap ve dung giua hai day: hai cuon (trai/phai) + loi sat o giua."""
    xm = x0 + 60
    d.rectangle([xm - 8, y0 + 10, xm + 8, y1 - 10], fill=A(CORE, a))
    for side in (-1, 1):
        xc = xm + side * 38
        for j in range(5):
            yy = y0 + 30 + j * (y1 - y0 - 60) / 4
            d.arc([xc - 20, yy - 20, xc + 20, yy + 20], 90 if side < 0 else 270, 270 if side < 0 else 450, fill=A(NAVY, a), width=6)


YT, YB = 430, 650                         # day tren / day duoi
XS0, XS1 = 50, 170                        # nguon
XT, XH = 205, 745                         # may tang ap (x0), may ha ap (x0)
XC0, XC1 = 380, 700                       # hai cuon day dai
XL = 950                                  # den


def circuit(d, t, long_, kx, heat, b, a=1.0, u_line=None):
    """long_: 0 day ngan / 1 hai cuon 20 m; kx: 0..1 may bien ap truot vao; heat 0..1 mau cuon day; b do sang den."""
    card(d, (XS0, 470, XS1, 610), fill=A(NAVY, a), r=16)
    text(d, ((XS0 + XS1) / 2, 540), "12 V", FS, WHITE, alpha=a)
    for y in (YT, YB):
        d.line([(XS1 - 60, y), (XL, y)], fill=A(NAVY, a), width=6)
    d.line([(XS1 - 60, YT), (XS1 - 60, 470)], fill=A(NAVY, a), width=6); d.line([(XS1 - 60, YB), (XS1 - 60, 610)], fill=A(NAVY, a), width=6)
    d.line([(XL, YT), (XL, 484)], fill=A(NAVY, a), width=6); d.line([(XL, YB), (XL, 576)], fill=A(NAVY, a), width=6)
    if long_ > 0:
        for y in (YT, YB):
            d.rectangle([XC0, y - 40, XC1, y + 40], fill=A(BG, a))
            d.line([(XC0, y), (XC1, y)], fill=A(NAVY, a * (1 - long_)), width=6)
            coil(d, XC0, XC1, y, heat, a * long_)
        text(d, ((XC0 + XC1) / 2, YT - 75), "20 m", FS, INK, alpha=a * long_)
        text(d, ((XC0 + XC1) / 2, YB + 75), "20 m", FS, INK, alpha=a * long_)
    if kx > 0:
        for x0, lab in ((XT, "tăng áp"), (XH, "hạ áp")):
            yo = (1 - kx) * -60
            d.rectangle([x0, YT - 30 + yo, x0 + 120, YB + 30 + yo], fill=A(BG, kx * a))
            for y in (YT, YB): d.line([(x0, y), (x0 + 120, y)], fill=A(NAVY, kx * a), width=6)
            d.rectangle([x0 + 10, YT + 10 + yo, x0 + 110, YB - 10 + yo], fill=A(BG, kx * a))
            xfmr(d, x0, YT + yo, YB + yo, kx * a)
            text(d, (x0 + 60, YT - 75), lab, FS, NAVY, alpha=kx * a)
    if u_line:
        text(d, ((XC0 + XC1) / 2, (YT + YB) / 2), u_line, FS, ORANGE, alpha=a)
    lamp(d, XL, 530, b, a)


def readouts(d, ka, kb, y0=790, b_ok=False):
    if ka <= 0: return
    card(d, (40, y0, 1040, y0 + 330), fill=A(WHITE, ka), outline=A(LIGHT, ka), w=3)
    text(d, (190, y0 + 150), "U đèn", FS, NAVY, alpha=ka); text(d, (190, y0 + 250), "I dây", FS, NAVY, alpha=ka)
    text(d, (520, y0 + 55), "không máy", FS, INK, alpha=ka)
    text(d, (520, y0 + 150), vn(UL_A) + " V", FS, INK, alpha=ka); text(d, (520, y0 + 250), vn(I_A, 2) + " A", FS, INK, alpha=ka)
    if kb > 0:
        text(d, (850, y0 + 55), "có máy", FS, INK, alpha=kb)
        text(d, (850, y0 + 150), vn(UL_B) + " V", FS, DGREEN, alpha=kb); text(d, (850, y0 + 250), vn(I_B, 2) + " A", FS, DGREEN, alpha=kb)


# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    lg = ease((t - (M[1] - 0.3)) / 0.6)
    circuit(d, t, lg, 0, 0.6 * lg, lerp(1.0, UL_A ** 2 / RL / 5, lg))
    a = appear(t, M[2] - 0.2, 0.5)
    if a <= 0: return
    y0 = 830 + (1 - a) * 40
    card(d, (50, y0, 1030, y0 + 500), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, "DỰ ĐOÁN", y0 + 62, a, color=PURPLE)
    for j, s2 in enumerate(("Thêm máy tăng áp và hạ áp.", "Đèn sáng thế nào?")):
        text(d, (W / 2, y0 + 180 + j * 84), s2, 60, INK, alpha=a)
    countdown(d, y0 + 380, t, M[2] + 0.3, sc["T"] - 0.1, a)


# ---------------- canh 2: Tien hanh ----------------
KX0, KX1 = 3.1, 3.9        # may bien ap vao
BR0, BR1 = 6.3, 7.0        # den sang len, day nguoi (cung phu de 3)
CB = 6.8                   # cot "co may"


def s_do(img, d, t, sc):
    kx = ease((t - KX0) / (KX1 - KX0))
    br = ease((t - BR0) / (BR1 - BR0))
    circuit(d, t, 1.0, kx, lerp(0.6, 0.05, br), lerp(UL_A ** 2 / RL / 5, UL_B ** 2 / RL / 5, br),
            u_line="dây: 48 V" if t >= CB + 0.4 else None)
    readouts(d, appear(t, 0.5, 0.4), appear(t, CB, 0.4))
    if t > 0.5:                                            # cham dong dien chay tren day tren (toc do ~ I)
        v = lerp(I_A, I_B, br) * 900
        for j in range(5):
            x = XS1 + ((t * v + j * 160) % (XL - XS1 - 20))
            if not (XC0 - 10 < x < XC1 + 10) and not (kx > 0.5 and (XT < x < XT + 120 or XH < x < XH + 120)):
                dot(d, x, YT, 10, BLUE)


# ---------------- canh 3: Dap an: hai den canh nhau + sut ap tren day (kiem-v1 muc 1, 6) ----------------
R2 = 3.6


def s_dapan(img, d, t, sc):
    ka = appear(t, 0.1, 0.4)
    pill(d, "ĐÁP ÁN · Gần bằng dây ngắn", 300, ka)
    k1 = appear(t, 0.1, 0.4)
    if k1 > 0:
        card(d, (40, 380, 1040, 800), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
        d.line([(W / 2, 410), (W / 2, 770)], fill=A(LIGHT, k1), width=4)
        for x, lab, u in ((290, "dây ngắn", U0), (790, "có máy", UL_B)):
            text(d, (x, 450), lab, FS, INK, alpha=k1)
            lamp(d, x, 590, k1 * (u ** 2 / RL / 5), k1)
            text(d, (x, 725), vn(u) + " V" if u != U0 else "12 V", FS, DGREEN, alpha=k1)
    k2 = appear(t, R2, 0.45)
    if k2 > 0:
        card(d, (40, 850, 1040, 1300), fill=A(WHITE, k2), outline=A(LIGHT, k2), w=3)
        text(d, (W / 2, 920), "sụt áp trên dây", FS, DRED, alpha=k2)
        for row, (lab, du) in enumerate((("không máy", I_A * RD), ("có máy", I_B * RD))):
            y = 1040 + row * 140
            text(d, (200, y), lab, FS, INK, alpha=k2)
            L = 470 * du / (I_A * RD) * ease((t - R2) / 0.8)
            d.rounded_rectangle([360, y - 35, 360 + max(40, L), y + 35], radius=14, fill=A(HOTW, k2))
            for q in range(-2, int(max(40, L) / 46) + 2):                   # soc chay: nhiet toa tren day (hinh khong dung yen)
                xs = 360 + q * 46 + (t * 70) % 46
                if 364 < xs < 360 + max(40, L) - 22:
                    d.line([(xs, y + 30), (xs + 18, y - 30)], fill=A((254, 202, 202), k2), width=8)
            text(d, (360 + max(40, L) + 25, y), vn(du) + " V", FS, DRED, alpha=k2, anchor="lm")


# ---------------- canh 4: Bay + chua noi duoc ----------------
BX, BV, BC = 1.8, 4.0, 6.4


def s_bay(img, d, t, sc):
    a1 = appear(t, 0.3, 0.45)
    pill(d, "BẪY", 300, a1, color=DRED)
    ks = clamp((t - BX) / 0.4)
    s0 = "“U cao thì dây nóng hơn”"
    text(d, (W / 2, 400), s0, 60, mix(INK, GRAY, ks), alpha=a1)
    if ks > 0:
        lw = tw(d, s0, F(60))
        d.line([(W / 2 - lw / 2 - 8, 402), (W / 2 - lw / 2 - 8 + (lw + 16) * ks, 402)], fill=A(DRED, 0.9 * a1), width=6)
        text(d, (W / 2 + lw / 2 + 50, 400), "✗", 80, DRED, alpha=ks * a1)
    if a1 > 0:
        card(d, (40, 470, 1040, 1060), fill=A(WHITE, a1), outline=A(LIGHT, a1), w=3)
        for row, (lab, I, heat) in enumerate((("12 V · " + vn(I_A, 2) + " A", I_A, 0.75), ("48 V · " + vn(I_B, 2) + " A", I_B, 0.05))):
            y = 560 + row * 260
            text(d, (W / 2, y), lab, FS, INK, alpha=a1)
            d.line([(110, y + 120), (970, y + 120)], fill=A(NAVY, a1), width=6)
            d.rectangle([250, y + 76, 830, y + 164], fill=A(WHITE, a1))
            if heat > 0.3:
                pul = 0.75 + 0.25 * math.sin(t * 3)
                for g in range(4, 0, -1):
                    d.rounded_rectangle([250 - 9 * g, y + 70 - 9 * g, 830 + 9 * g, y + 170 + 9 * g], radius=40, fill=A(ORANGE, a1 * 0.13 * pul))
            coil(d, 250, 830, y + 120, heat, a1, n=11)
            for j in range(int(5 * heat)):                     # vet hoi nong tren day nong
                xw = 300 + j * 120; yw = y + 80 - 4 * math.sin(t * 3 + j)
                d.line([(xw + 12 * math.sin(k / 2 + t * 4), yw - k * 6) for k in range(5)], fill=A(HOTW, a1 * 0.8), width=6)
            for j in range(4):                                  # cham dong dien, nhanh khi I lon
                x = 110 + ((t * I * 1200 + j * 215) % 860)
                if not 240 < x < 840: dot(d, x, y + 120, 10, A(BLUE, a1))
    kv = appear(t, BV, 0.45)
    if kv > 0: text(d, (W / 2, 1130), "✓ Nóng theo dòng I", FS, DGREEN, alpha=kv)
    k4 = appear(t, BC, 0.45)
    if k4 > 0:
        card(d, (40, 1220, 1040, 1360), fill=A(WHITE, k4), outline=A(NAVY, k4), w=5)
        text(d, (W / 2, 1290), "Coi máy biến áp lí tưởng", FS, NAVY, alpha=k4)


# ---------------- canh 5: Chot + THU NGHI ----------------
END_Q, END_C, END_G = 0.2, 3.0, 2.8


def s_end(img, d, t, sc):
    k0 = appear(t, END_C, 0.5)
    card(d, (50, 290, 1030, 430), fill=A((236, 253, 243), k0), outline=A(GREEN, k0), w=6)
    text(d, (W / 2, 360), "Truyền xa: dùng điện áp cao", 60, DGREEN, alpha=k0)
    k1 = appear(t, END_Q, 0.5)
    card(d, (40, 470, 1040, 1590), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pill(d, "THỬ NGHĨ", 535, k1, color=ORANGE)
    for j, s in enumerate(("Không máy: I = " + vn(I_A, 2) + " A", "Có máy: I = " + vn(I_B, 2) + " A", "Hao phí trên dây giảm mấy lần?")):
        text(d, (W / 2, 650 + j * 80), s, 60, INK, alpha=k1)
    if k1 > 0:                                                   # hai cuon day (tong 10 Ω, kiem-v1 muc 2), dong chay; khong ghi so W
        for y in (930, 1120):
            d.line([(110, y), (970, y)], fill=A(NAVY, k1), width=6)
            d.rectangle([300, y - 44, 780, y + 44], fill=A(WHITE, k1))
            coil(d, 300, 780, y, 0.35 + 0.35 * math.sin(t * 2.4), k1, n=9)
            for j in range(6):
                x = 110 + ((t * 160 + j * 143) % 860)
                if not 290 < x < 790: dot(d, x, y, 16, A(BLUE, k1))
        text(d, (540, 1025), "hai cuộn: 10 Ω", FS, INK, alpha=k1)
    kg = appear(t, END_Q + END_G, 0.5)
    if kg > 0:
        card(d, (240, 1240, 840, 1340), fill=A((255, 247, 237), kg), r=24)
        text(d, (W / 2, 1290), "R không đổi", 56, ORANGE, alpha=kg)
    countdown(d, 1440, t, END_Q + 0.5, sc["T"] - 0.1, k1)


def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.3, "tap"), (h["t0"] + h["M"][2] - 0.2, "open"), (h["t0"] + h["T"] - 0.1, "ding"),
            (do["t0"] + KX0, "tap"),
            (da["t0"] + 0.1, "ding"),
            (b["t0"] + 0.3, "buzz"), (b["t0"] + BV, "tap"),
            (e["t0"] + END_Q + 0.1, "open")]


CLIP = dict(id="tn-l12-mayphatdien-04", header="VẬT LÍ 12 · MÔ PHỎNG", footer="Truyền tải điện năng · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Đèn 12 V ở cuối dây dài", draw=s_hook, tail=0.3, caps=[
   ("Dây ngắn: đèn sáng rõ.", 2.6),
   ("Hai cuộn dây: đèn mờ.", 2.5),
   ("Dừng lại, tự đoán.", 5.3)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Đo U đèn, I dây.", 2.5),
   ("Lắp máy tăng áp, hạ áp.", 3.4),
   ("Đèn sáng trở lại.", 3.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("So hai đèn.", 3.5),
   ("Dây ăn bớt rất ít.", 4.4)]),
 dict(key="bay", title="Bẫy và giới hạn", draw=s_bay, tail=0.2, caps=[
   ("Hai dây, hai mức áp.", 2.94),
   ("Dây 48 V mát hơn.", BC - 3.34),
   ("Đây là mô phỏng.", 2.9)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.1, caps=[
   ("Dừng lại, tự trả lời.", 9.8)]),
])
