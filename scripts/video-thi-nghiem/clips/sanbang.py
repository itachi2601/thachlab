# Clip: sân băng (1/2) — dùng chung cho 2 hộp vi_du (2/12/2026, nhóm B, tự dựng thay quay điện thoại):
#   tn-l10-newton3-02 (bài 61, đẩy thành sân, trượt lùi)  +  tn-l10-baotoandl-04 (bài 74, cú ôm trên băng).
#   Tách khỏi sanbangb (trondeu-01 + dd-qd-03): 4 ý ở 4 bài không gói nổi trong 50 s mà còn đủ Dự đoán + chốt;
#   chia theo loại ý: clip này = tương tác/lực (động lực học), sanbangb = quỹ đạo vòng (động học).
# Số liệu kho:
#   newton3-02: tham_so m = 60 kg, F = 150 N (bằng lực thành đẩy người), so_lieu_mau hàng 1: v rời thành 0,882 m/s;
#     thành gắn Trái Đất: a ≈ 0 (mo_hinh).
#   baotoandl-04: so_lieu_mau hàng 1: m1 = m2 = 50 kg, v1 = 4, v = 2,0 m/s ; hàng 2: m2 = 30 kg -> v = 2,5 m/s.
# Dự đoán (K10): lúc ôm, lực An đẩy Bình so với lực Bình đẩy An -> bằng nhau (định luật III; bằng chứng trong clip:
#   cùng 50 kg, cùng đổi 2 m/s trong cùng lúc ôm). Không trùng quiz mở bài 61 (đẩy thành -> lùi) và 74 (v chung 2 m/s);
#   Câu 3 bài 61 (muỗi–kính) cùng ý "vật đang chạy" nhưng khác tình huống.
# Bẫy: "lực và phản lực triệt tiêu" (kho newton3-02 hien_tuong_hay_sai) -> hai lực đặt lên hai người.
# Câu chốt (tự suy, kho baotoandl-04 hàng 2): Bình chỉ 30 kg, An vẫn 50 kg 4 m/s. Lúc ôm ai đổi tốc độ nhiều hơn?
#   Đáp: Bình (lực bằng nhau, nhẹ hơn -> gia tốc lớn hơn; số kho: An 4 -> 2,5 đổi 1,5; Bình 0 -> 2,5 đổi 2,5).
#   Số 2,5 / 1,5 không hiện trên màn.
from engine import *

ICE = (214, 234, 247); ICE_D = (148, 186, 214); RAIL = (120, 113, 108); RAIL_D = (68, 64, 60)
DRED = (185, 28, 28); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); DBLUE = (29, 78, 216)
C_AN = BLUE; C_BINH = ORANGE; C_NG = TEAL
YF = 900                                     # mặt băng (chân người)

def pill(d, cx, cy, s, fill, alpha=1.0, size=58):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(fill, alpha), r=38)
    text(d, (cx, cy), s, size, WHITE, alpha=alpha)

def bar(d, y, t, t0, t1, col, a=1.0, x0=140, x1=940):
    """thanh đếm liền (không chia chấm), cao 70 px, co dần từ phải sang trái"""
    p = clamp((t - t0) / (t1 - t0))
    card(d, (x0, y, x1, y + 70), fill=A(WHITE, a), outline=A(GRAY, a), r=35, w=4)
    xe = x0 + (x1 - x0) * (1 - p)
    if xe - x0 > 40: card(d, (x0, y, xe, y + 70), fill=A(col, a), r=35)

def ice(d, a=1.0, x0=40, x1=1040):
    d.rectangle([x0, YF, x1, YF + 60], fill=A(ICE, a))
    d.line([(x0, YF), (x1, YF)], fill=A(ICE_D, a), width=5)

def skater(d, x, col, a=1.0, face=1, arms="front", s=1.0):
    """người trượt nhìn ngang; chân ở YF, face = +1 nhìn sang phải"""
    c = A(col, a); hh = 34 * s
    yh = YF - 300 * s
    d.ellipse([x - hh, yh - hh, x + hh, yh + hh], fill=c)
    d.line([(x, yh + hh), (x, YF - 120 * s)], fill=c, width=int(26 * s))          # thân
    d.line([(x, YF - 120 * s), (x - 26 * s, YF - 14)], fill=c, width=int(18 * s))   # chân
    d.line([(x, YF - 120 * s), (x + 26 * s, YF - 14)], fill=c, width=int(18 * s))
    d.line([(x - 70 * s, YF - 6), (x + 70 * s, YF - 6)], fill=A(RAIL_D, a), width=6)  # lưỡi giày
    ys = YF - 230 * s
    if arms == "front":
        d.line([(x, ys), (x + face * 95 * s, ys + 10)], fill=c, width=int(16 * s))
    elif arms == "down":
        d.line([(x, ys), (x + face * 30 * s, ys + 95 * s)], fill=c, width=int(16 * s))

def tag(d, x, y, s, col, a=1.0, size=55):
    text(d, (x, y), s, size, col, alpha=a)

def rail(d, a=1.0):
    d.rectangle([60, 520, 120, YF + 60], fill=A(RAIL, a))
    for yy in range(560, YF, 70): d.line([(64, yy), (116, yy)], fill=A(RAIL_D, a), width=3)

def vline(d, x, y, n=3, col=GRAY, a=1.0, face=1):
    """vệt gió sau lưng người đang lướt"""
    for i in range(n):
        yy = y + i * 40
        d.line([(x - face * (60 + i * 12), yy), (x - face * (140 + i * 12), yy)], fill=A(col, a), width=5)

# ---------------- cảnh 1: Dự đoán (K10: không vẽ nút lựa chọn) ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 265, 1040, 1010), fill=WHITE, outline=LIGHT, w=3)
    ice(d)
    xa = 170 + 26 * t                          # An lướt tới chậm, chưa chạm Bình
    skater(d, xa, C_AN, face=1, arms="front"); vline(d, xa, 620)
    tag(d, xa, 470, "An", DBLUE); tag(d, xa, 970 - 0, "50 kg", DBLUE)
    arrow(d, (xa + 60, 395), (xa + 220, 395), DBLUE, w=7, head=22)
    tag(d, xa + 140, 340, "4 m/s", DBLUE)
    xb = 800
    skater(d, xb, C_BINH, face=-1, arms="down")
    tag(d, xb, 470, "Bình", DORANGE); tag(d, xb, 970, "50 kg", DORANGE)
    tag(d, xb, 360, "đứng yên", DORANGE)
    k = appear(t, M[1] - 0.2, 0.5)
    if k <= 0: return
    y0 = 1060 + (1 - k) * 30
    card(d, (40, y0, 1040, y0 + 525), fill=A(WHITE, k), outline=A(PURPLE, k), w=6)
    pill(d, W / 2, y0 + 70, "DỰ ĐOÁN", PURPLE, k)
    text(d, (W / 2, y0 + 180), "Lúc ôm: An đẩy Bình,", 58, INK, alpha=k)
    text(d, (W / 2, y0 + 260), "Bình đẩy An.", 58, INK, alpha=k)
    text(d, (W / 2, y0 + 345), "Lực nào lớn hơn?", 60, PURPLE, alpha=k)
    bar(d, y0 + 420, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, k)

# ---------------- cảnh 2: Đẩy thành sân (newton3-02) ----------------
TC0, TC1 = 0.5, 1.9                          # tay chạm thành (biểu diễn t_c = 0,4 s, quay chậm)
def s_tuong(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 265, 1040, 1010), fill=WHITE, outline=LIGHT, w=3)
    ice(d, x0=40); rail(d)
    x0 = 230
    x = x0 if t < TC1 else x0 + 120 * (t - TC1)          # rời tay: lùi đều (ma sát nhỏ bỏ qua trong đoạn ngắn)
    touching = TC0 <= t < TC1
    skater(d, x, C_NG, face=-1, arms="front" if t < TC1 + 0.3 else "down")
    if t >= TC1: vline(d, x, 620, col=GRAY, face=1)
    # cặp lực khi tay còn chạm thành: dài bằng nhau
    k = appear(t, TC0, 0.3) * (1 - appear(t, TC1 + 1.2, 0.4))
    if k > 0:
        arrow(d, (290, 560), (128, 560), A(RED, k), w=9, head=24)          # người đẩy thành: đặt lên thành
        arrow(d, (x - 20, 700), (x + 142, 700), A(GREEN, k), w=9, head=24)  # thành đẩy người: đặt lên người
    kl = appear(t, TC0 + 0.1, 0.4)
    tag(d, x, 970, "60 kg", TEAL, a=kl)
    card(d, (450, 300, 1025, 520), fill=A((250, 250, 252), kl), outline=A(LIGHT, kl), r=24, w=3)
    arrow(d, (475, 360), (565, 360), A(RED, kl), w=8, head=20)
    text(d, (590, 360), "lên thành 150 N", 55, DRED, anchor="lm", alpha=kl)
    arrow(d, (475, 460), (565, 460), A(GREEN, kl), w=8, head=20)
    text(d, (590, 460), "lên người 150 N", 55, DGREEN, anchor="lm", alpha=kl)
    kv = appear(t, M[1], 0.45)
    if kv > 0:
        card(d, (40, 1060, 1040, 1300), fill=A(WHITE, kv), outline=A(TEAL, kv), w=6)
        text(d, (W / 2, 1180), "rời tay: lùi 0,88 m/s", 60, TEAL, alpha=kv)

# ---------------- cảnh 3: Cú ôm (baotoandl-04) ----------------
XA0, XB0, GAP = 145, 535, 110                # An bắt đầu, Bình đứng, khoảng cách khi ôm
V1 = 170.0                                   # px/s ứng 4 m/s
TH = 0.4 + (XB0 - GAP - XA0) / V1            # lúc chạm
def pos_hug(t):
    if t < 0.4: return XA0, XB0
    if t < TH: return XA0 + V1 * (t - 0.4), XB0
    s = V1 / 2 * (t - TH)                    # sau ôm: chung 2 m/s
    return XB0 - GAP + s, XB0 + s

GX0, GX1, GY0, PV = 200, 980, 1500, 70       # đồ thị v–t: v = 0 ở GY0, 70 px / (m/s)
def vt_line(d, t, sc, col, v_pre, v_post, k=1.0):
    T = sc["T"]; pts = []
    n = 60
    for i in range(n + 1):
        tt = T * i / n
        if tt > t: break
        v = v_pre if tt < TH else lerp(v_pre, v_post, clamp((tt - TH) / 0.35))
        pts.append((GX0 + (GX1 - GX0) * tt / T, GY0 - PV * v))
    if len(pts) > 1: d.line(pts, fill=A(col, k), width=9)

def s_om(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 265, 1040, 1010), fill=WHITE, outline=LIGHT, w=3)
    ice(d)
    xa, xb = pos_hug(t)
    skater(d, xb, C_BINH, face=-1, arms="down" if t < TH else "front")
    skater(d, xa, C_AN, face=1, arms="front")
    tag(d, xa - 30, 470, "An", DBLUE); tag(d, xb + 25, 470, "Bình", DORANGE)
    vline(d, xa, 620, face=1)
    # đồ thị tốc độ theo thời gian
    card(d, (40, 1040, 1040, 1590), fill=WHITE, outline=LIGHT, w=3)
    text(d, (120, 1090), "tốc độ (m/s)", 55, INK, anchor="lm")
    d.line([(GX0, 1150), (GX0, GY0)], fill=INK, width=5); d.line([(GX0, GY0), (GX1, GY0)], fill=INK, width=5)
    for v in (0, 2, 4):
        y = GY0 - PV * v
        text(d, (GX0 - 40, y), str(v), 55, INK)
        if v: d.line([(GX0, y), (GX1, y)], fill=LIGHT, width=3)
    text(d, (GX1 - 10, GY0 + 50), "thời gian", 55, MUTED, anchor="rm")
    vt_line(d, t, sc, C_BINH, 0.0, 2.0); vt_line(d, t, sc, C_AN, 4.0, 2.0)
    xt = GX0 + (GX1 - GX0) * TH / sc["T"]
    kk = appear(t, TH, 0.3)
    if kk > 0:
        for yy in range(1160, GY0, 26): d.line([(xt, yy), (xt, yy + 13)], fill=A(GRAY, kk), width=4)
        text(d, (xt, GY0 + 50), "ôm", 55, INK, alpha=kk)
    kd = appear(t, M[1], 0.45)
    if kd > 0:                               # ngoặc đánh dấu mỗi bạn đổi 2 m/s
        xr = GX1 - 70
        d.line([(xr, GY0 - PV * 4), (xr, GY0 - PV * 2)], fill=A(C_AN, kd), width=7)
        d.line([(xr + 34, GY0 - PV * 2), (xr + 34, GY0)], fill=A(C_BINH, kd), width=7)
        for yy, cc in ((GY0 - PV * 4, C_AN), (GY0 - PV * 2, C_AN)): d.line([(xr - 14, yy), (xr + 14, yy)], fill=A(cc, kd), width=6)
        for yy in (GY0 - PV * 2, GY0): d.line([(xr + 20, yy), (xr + 48, yy)], fill=A(C_BINH, kd), width=6)
        text(d, (xr - 30, GY0 - PV * 3), "2", 55, DBLUE, anchor="rm", alpha=kd)
        text(d, (xr - 30, GY0 - PV * 1), "2", 55, DORANGE, anchor="rm", alpha=kd)

# ---------------- cảnh 4: Kết quả ----------------
def pair_arrows(d, xc, y, L, k):
    """cặp lực lúc ôm: lên Bình hướng phải, lên An hướng trái, dài bằng nhau"""
    arrow(d, (xc + 10, y), (xc + 10 + L, y), A(DORANGE, k), w=9, head=24)
    arrow(d, (xc - 10, y + 90), (xc - 10 - L, y + 90), A(DBLUE, k), w=9, head=24)

def s_kq(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 265, 1040, 1010), fill=WHITE, outline=LIGHT, w=3)
    ice(d)
    xa, xb = 440, 550
    skater(d, xb, C_BINH, face=-1, arms="front"); skater(d, xa, C_AN, face=1, arms="front")
    g = clamp((t - 0.5) / 1.6)
    if g > 0: pair_arrows(d, 495, 640, 30 + 170 * g, 1.0)
    kl = appear(t, 1.2, 0.4)
    text(d, (820, 560), "An đẩy Bình", 55, DORANGE, alpha=kl)
    text(d, (60, 800), "Bình đẩy An", 55, DBLUE, anchor="lm", alpha=kl)
    ka = appear(t, M[1], 0.45)
    if ka <= 0: return
    card(d, (40, 1060, 1040, 1300), fill=A(WHITE, ka), outline=A(NAVY, ka), w=6)
    pill(d, W / 2, 1180, "ĐÁP ÁN · bằng nhau", NAVY, ka, size=60)

# ---------------- cảnh 5: Rút ra ----------------
def s_rutra(img, d, t, sc):
    M = sc["M"]
    k1 = appear(t, 0.3, 0.45)
    card(d, (40, 265, 1040, 1010), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
    pill(d, W / 2, 340, "RÚT RA", GREEN, k1)
    text(d, (W / 2, 520), "Bằng nhau · ngược chiều", 62, DRED, alpha=k1)
    g = clamp((t - 0.6) / 1.8)                # hai mũi tên mọc dần trên hai khối khác nhau
    d.rounded_rectangle([170, 700, 370, 900], radius=20, fill=A(ICE, k1), outline=A(C_AN, k1), width=6)
    d.rounded_rectangle([710, 700, 910, 900], radius=20, fill=A(ICE, k1), outline=A(C_BINH, k1), width=6)
    if g > 0:                                 # lực lên An hướng trái (đặt ở An), lực lên Bình hướng phải (đặt ở Bình)
        arrow(d, (160, 800), (160 - 110 * g, 800), A(DBLUE, k1), w=8, head=22)
        arrow(d, (920, 800), (920 + 110 * g, 800), A(DORANGE, k1), w=8, head=22)
    text(d, (270, 950), "An", 55, DBLUE, alpha=k1); text(d, (810, 950), "Bình", 55, DORANGE, alpha=k1)
    k4 = appear(t, M[1] - 0.1, 0.45)
    if k4 <= 0: return
    yk = 1060 + (1 - k4) * 30
    card(d, (40, yk, 1040, yk + 360), fill=A(WHITE, k4), outline=A(NAVY, k4), w=6)
    pill(d, W / 2, yk + 70, "CHƯA NÓI ĐƯỢC", NAVY, k4)
    text(d, (W / 2, yk + 230), "Lực ôm: chưa đo", 64, DRED, alpha=k4)

# ---------------- cảnh 6: Bẫy ----------------
def s_bay(img, d, t, sc):
    M = sc["M"]
    a1 = appear(t, 0.15, 0.4)
    card(d, (40, 265, 1040, 1590), fill=A(WHITE, a1), outline=A(DRED, a1), w=6)
    pill(d, W / 2, 335, "BẪY", DRED, a1)
    q = "Lực, phản lực triệt tiêu?"
    ks = clamp((t - M[1]) / 0.4); lw = tw(d, q, F(58)); yy = 460
    text(d, (W / 2, yy), q, 58, mix(INK, GRAY, ks), alpha=a1)
    if ks > 0:
        d.line([(W / 2 - lw / 2 - 6, yy + 2), (W / 2 - lw / 2 - 6 + (lw + 12) * ks, yy + 2)], fill=A(DRED, 0.85), width=6)
        text(d, (W / 2 + lw / 2 + 40, yy), "✗", 64, DRED, alpha=ks)
    # trái: hai lực trên MỘT vật -> triệt tiêu ; phải: lực–phản lực trên HAI người -> không cộng
    g = clamp((t - 0.6) / 1.4)
    card(d, (70, 560, 520, 1180), fill=A((248, 248, 250), a1), r=24)
    card(d, (560, 560, 1010, 1180), fill=A((248, 248, 250), a1), r=24)
    text(d, (295, 620), "một vật", 55, INK, alpha=a1)
    text(d, (785, 620), "hai người", 55, INK, alpha=a1)
    d.rounded_rectangle([225, 790, 365, 930], radius=18, fill=A(LIGHT, a1), outline=A(RAIL_D, a1), width=5)
    L = 40 + 70 * g
    arrow(d, (365, 860), (365 + L, 860), A(RED, a1), w=8, head=20)
    arrow(d, (225, 860), (225 - L, 860), A(RED, a1), w=8, head=20)
    text(d, (295, 1090), "đứng yên", 55, INK, alpha=a1)
    # lực lên từng người (lúc ôm: lực lên An hướng ngược, lực lên Bình hướng tới); không cộng được
    sep = 45
    for xc, col, dirn in ((785 - sep, C_AN, -1), (785 + sep, C_BINH, 1)):
        d.ellipse([xc - 26, 740, xc + 26, 792], fill=A(col, a1))
        d.line([(xc, 790), (xc, 930)], fill=A(col, a1), width=20)
        arrow(d, (xc + dirn * 18, 860), (xc + dirn * (18 + L), 860), A(col, a1), w=8, head=20)
    kc = appear(t, M[1] + 2.0, 0.4)
    text(d, (785, 1090), "đều đổi tốc độ", 55, DGREEN, alpha=kc)
    if kc > 0: text(d, (960, 620), "✓", 64, DGREEN, alpha=kc)

# ---------------- cảnh 7: Chốt ----------------
def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    card(d, (40, 265, 1040, 1010), fill=A(WHITE, k), outline=A(LIGHT, k), w=3)
    ice(d, a=k)
    xa = 200 + 18 * t
    skater(d, xa, C_AN, a=k, face=1, arms="front"); vline(d, xa, 620, a=k)
    tag(d, xa, 470, "An", DBLUE, a=k); tag(d, xa, 970, "50 kg", DBLUE, a=k)
    arrow(d, (xa + 60, 395), (xa + 220, 395), A(DBLUE, k), w=7, head=22)
    tag(d, xa + 140, 340, "4 m/s", DBLUE, a=k)
    skater(d, 800, C_BINH, a=k, face=-1, arms="down", s=0.82)
    tag(d, 800, 520, "Bình", DORANGE, a=k); tag(d, 800, 970, "30 kg", DORANGE, a=k)
    card(d, (40, 1060, 1040, 1590), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, W / 2, 1130, "THỬ NGHĨ", ORANGE, k)
    text(d, (W / 2, 1240), "Lúc ôm, ai đổi", 60, DORANGE, alpha=k)
    text(d, (W / 2, 1325), "tốc độ nhiều hơn?", 60, DORANGE, alpha=k)
    bar(d, 1440, t, 0.9, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, w_, o, kq, r, b, e = (sc[x] for x in ("hook", "tuong", "om", "kq", "rutra", "bay", "end"))
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (w_["t0"] + TC0, "tap"), (o["t0"] + TH, "tap"),
            (kq["t0"] + kq["M"][1], "ding"), (r["t0"] + r["M"][1], "tap"), (b["t0"] + b["M"][1], "buzz"),
            (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-newton3-02", header="VẬT LÍ 10 · VÍ DỤ", footer="Định luật III Newton · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Cú ôm trên sân băng", draw=s_hook, tail=0.2, caps=[
   ("Bình đứng yên.", 2.5),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="tuong", title="Đẩy thành sân", draw=s_tuong, tail=0.3, caps=[
   ("Đẩy rồi buông tay.", 2.6),
   ("Người lùi, thành im.", 2.6)]),
 dict(key="om", title="Lúc ôm", draw=s_om, tail=0.3, caps=[
   ("Ôm xong, cùng lướt.", 2.6),
   ("Mỗi bạn đổi 2 m/s.", 3.0)]),
 dict(key="kq", title="Kết quả", draw=s_kq, tail=0.3, caps=[
   ("Cùng 50 kg, cùng đổi 2 m/s.", 3.4),
   ("Đáp án: bằng nhau.", 2.6)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.6, caps=[
   ("Mỗi người một lực.", 3.4),
   ("Thiếu thời gian ôm.", 3.3)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Cộng hai lực này?", 2.8),
   ("Không: hai lực, hai người.", 4.7)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("Dừng lại, tự trả lời.", 5.6)]),
])
