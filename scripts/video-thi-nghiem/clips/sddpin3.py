# Clip: tn-l11-do-sdd-pin-03 - Pin cu "con 1,5 V" ma xe khong chay: von ke luc ho mach va luc co tai (nhom B vi_du, 2/12/2026)
# So lieu tu content/thi-nghiem/tn-l11-do-sdd-pin-03.json (E = 1,50 V; so_lieu_mau r, R, I, U):
#   pin cu + xe   : r 0,8  R 2  -> I 0,53 A, U 1,06 V   (mo bai cua bai da neu 1,50 / 1,06 / 0,53 -> chi la canh mo)
#   pin moi + xe  : so cua BAI (bang pin moi, Rx = 0): E 1,58 V, r 0,26 -> I 0,701 A, U 1,40 V (Bay). Khong dung hang kho 0,25/1,333.
#   pin cu + den 16 Om (tu suy, KHONG dung hang R = 10 cua kho vi bang do 01 cua bai co 10 Om -> 1,40 V):
#                   I = 1,5/16,8 = 0,089 A -> 0,09 ; U = 1,429 V -> 1,43 (Du doan)
#   Phan mat trong pin (tu suy E - U): 0,44 V (kho rut_ra) ; 0,07 V.
# Canh: Du doan (K10: chi cau hoi + hinh; mo bai da biet ho mach 1,50, chay xe 1,06 -> thay xe bang den nho 16 Om: von ke?)
#   -> Tien hanh (K mo / K dong xe / thay den, K dong; bang U - I) -> Dap an (1,43 V; cot U ba truong hop, phan mat 0,44 / 0,07 V)
#   -> Bay ("1,50 V la pin con tot": K mo moi 1,58 / cu 1,50 gan nhau, K dong 1,40 / 1,06 xa nhau) + Chua noi duoc
#   -> THU NGHI: pin cu nay noi HAI den 16 Om mac song song -> R = 8 Om, U = 1,5*8/8,8 = 1,364 V ~ 1,36 V (tu suy).
#   Buoc chua chieu: ghep song song -> R tuong duong. 1,36 khong hien trong clip; goi y chi neu du kien r = 0,8 Om.
# Von ke / ampe ke: so doc la HAM CUA TRANG THAI khoa (cung moc t voi hinh khoa dong/mo) -> khong lech pha.
# Mach: pin (+ tren) -> ampe ke A -> khoa K -> tai -> ve (-) pin ; von ke V song song hai cuc pin.
from engine import *
import math as _m

E = 1.50
ROWS = {"xe": (0.8, 2.0, 0.53, 1.06), "den": (0.8, 16.0, 0.089, 1.429), "moi": (0.26, 2.0, 0.70, 1.40)}
E_MOI = 1.58
def _kiem_so():
    import json, os
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l11-do-sdd-pin-03.json")))
    hang = [tuple(h) for h in k["so_lieu_mau"]["hang"]]
    assert ROWS["xe"] in hang                     # "den" (16 Om) va "moi" (so cua bai) ghi o so_lieu_mau.ghi_chu
    for key, (r, R, I, U) in ROWS.items():
        e = E_MOI if key == "moi" else E
        assert abs(e / (R + r) - I) < 0.01 and abs(e * R / (R + r) - U) < 0.012, key
    R2 = 16 * 16 / 32; assert abs(E * R2 / (R2 + 0.8) - 1.364) < 1e-3   # ca chot (tu suy): 1,36 V
_kiem_so()

def vn(x, nd=2): return f"{x:.{nd}f}".replace(".", ",")
DRED = (185, 28, 28); DORANGE = (176, 64, 8); DGREEN = (20, 83, 45); PEACH = (255, 237, 213); WIRE = (40, 46, 70)
LCD = (220, 240, 225); LCDT = (20, 60, 30)

def pill(d, s, y, a, color=NAVY, size=58, cx=W / 2):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, y - 40, cx + pw / 2, y + 40), fill=A(color, a), r=38)
    text(d, (cx, y), s, size, WHITE, alpha=a)

def bar(d, y, t, t0, t1, col, a=1.0):
    p = clamp((t - t0) / (t1 - t0))
    d.rounded_rectangle([110, y, 970, y + 110], radius=24, fill=A(LIGHT, a))
    if p < 1: d.rounded_rectangle([110, y, 110 + max(48, 860 * (1 - p)), y + 110], radius=24, fill=A(col, a))

def reading(K, load):
    """So doc (U, I) chi phu thuoc trang thai khoa va tai: mo -> E, 0 ; dong -> hang kho."""
    if not K: return E, 0.0
    _, _, I, U = ROWS[load]; return U, I

# ---------------- mach (khung nguon 1080x1920) ----------------
XL, XR, YT, YB = 170, 900, 560, 900
def meters(d, K, load):
    U, I = reading(K, load)
    for x0, lab, val in ((60, "Vôn kế", f"{vn(U)} V"), (560, "Ampe kế", f"{vn(I)} A")):
        card(d, (x0, 290, x0 + 460, 460), fill=(70, 78, 100), r=22)
        text(d, (x0 + 230, 330), lab, 56, WHITE)
        card(d, (x0 + 40, 365, x0 + 420, 445), fill=LCD, r=12)
        text(d, (x0 + 230, 406), val, 62, LCDT)

def circuit(d, t, K, load):
    w = 6
    d.line([(XL, YT), (XR, YT)], fill=WIRE, width=w); d.line([(XL, YB), (XR, YB)], fill=WIRE, width=w)
    d.line([(XL, YT), (XL, 640)], fill=WIRE, width=w); d.line([(XL, 820), (XL, YB)], fill=WIRE, width=w)
    d.line([(XR, YT), (XR, 650)], fill=WIRE, width=w); d.line([(XR, 810), (XR, YB)], fill=WIRE, width=w)
    # pin (cuc + o tren)
    d.rectangle([XL - 40, 640, XL + 40, 820], fill=(90, 96, 120), outline=NAVY, width=4)
    d.rectangle([XL - 14, 626, XL + 14, 640], fill=NAVY)
    text(d, (XL + 72, 668), "+", 58, RED)
    text(d, (XL + 72, 795), "−", 58, NAVY)
    # von ke song song pin (nhanh trai)
    d.line([(XL, YT), (75, YT), (75, 685)], fill=WIRE, width=w); d.line([(75, 775), (75, YB), (XL, YB)], fill=WIRE, width=w)
    d.ellipse([75 - 45, 730 - 45, 75 + 45, 730 + 45], fill=WHITE, outline=NAVY, width=5); text(d, (75, 732), "V", 56, NAVY)
    # ampe ke noi tiep
    d.ellipse([400 - 45, YT - 45, 400 + 45, YT + 45], fill=WHITE, outline=NAVY, width=5); text(d, (400, YT + 2), "A", 56, NAVY)
    # khoa K
    kx = 650; d.rectangle([kx - 70, YT - 12, kx + 70, YT + 12], fill=BG)
    d.ellipse([kx - 80, YT - 10, kx - 60, YT + 10], fill=NAVY); d.ellipse([kx + 60, YT - 10, kx + 80, YT + 10], fill=NAVY)
    ang = 0 if K else 32
    d.line([(kx - 70, YT), (kx - 70 + 140 * _m.cos(_m.radians(ang)), YT - 140 * _m.sin(_m.radians(ang)))], fill=WIRE, width=8)
    text(d, (kx, YT + 58), "K", 56, NAVY)
    # tai
    cy = 730
    if load == "xe":
        d.ellipse([XR - 75, cy - 75, XR + 75, cy + 75], fill=WHITE, outline=NAVY, width=5); text(d, (XR, cy + 2), "M", 58, NAVY)
        text(d, (XR - 110, cy), "Xe", 58, INK, anchor="rm")
        if K:                                         # dong co quay i ach (cham)
            a = t * 2.2
            for j in range(3):
                b = a + j * 2.094; d.line([(XR, cy), (XR + 60 * _m.cos(b), cy + 60 * _m.sin(b))], fill=A(ORANGE, 0.55), width=5)
    else:
        if K: d.ellipse([XR - 105, cy - 105, XR + 105, cy + 105], fill=A(YELLOW, 0.35))
        d.ellipse([XR - 75, cy - 75, XR + 75, cy + 75], fill=(255, 244, 200) if K else WHITE, outline=NAVY, width=5)
        d.line([(XR - 53, cy - 53), (XR + 53, cy + 53)], fill=NAVY, width=5); d.line([(XR - 53, cy + 53), (XR + 53, cy - 53)], fill=NAVY, width=5)
        text(d, (XR - 110, cy), "Đèn 16 Ω", 58, INK, anchor="rm")
    text(d, (XL + 60, 732), "pin cũ", 56, INK, anchor="lm")

TROWS = [("Hở mạch", E, 0.0), ("Chạy xe", ROWS["xe"][3], ROWS["xe"][2]), ("Đèn 16 Ω", ROWS["den"][3], ROWS["den"][2])]
def table(d, n, y=980, hl=()):
    card(d, (60, y, 1020, y + 390), fill=WHITE, outline=NAVY, w=4)
    for x, c in ((250, "Mạch"), (610, "U (V)"), (870, "I (A)")): text(d, (x, y + 50), c, 56, NAVY)
    d.line([(90, y + 92), (990, y + 92)], fill=LIGHT, width=4)
    for i in range(n):
        yy = y + 145 + i * 85; s, U, I = TROWS[i]
        if i in hl: d.rounded_rectangle([80, yy - 38, 1000, yy + 38], radius=18, fill=PEACH)
        text(d, (250, yy), s, 56, INK); text(d, (610, yy), vn(U), 58, BLUE); text(d, (870, yy), vn(I), 58, BLUE)

# ---------------- canh 1: Du doan (K10: chi cau hoi + hinh) ----------------
T_HK = 2.4                                           # hook: dong K luc 1,6 s (so doc doi cung luc)
def s_hook(img, d, t, sc):
    M = sc["M"]; K = t >= T_HK
    meters(d, K, "xe"); circuit(d, t, K, "xe")
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1010 + (1 - a) * 40
    card(d, (50, y0, 1030, y0 + 560), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, "DỰ ĐOÁN", y0 + 62, a, PURPLE)
    for j, s in enumerate(("Thay xe bằng đèn nhỏ 16 Ω.", "Vôn kế chỉ bao nhiêu?")):
        text(d, (W / 2, y0 + 190 + j * 95), s, 62, INK, alpha=a)
    bar(d, y0 + 440, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: Tien hanh ----------------
# moc (giay trong canh): K mo voi xe tu dau; dong K; mo K + thay den; dong K. Hang bang hien 0,6 s sau moc tuong ung.
T_D1, T_O, T_D2 = 3.0, 5.6, 8.5
def state(t):
    if t < T_D1: return False, "xe"
    if t < T_O: return True, "xe"
    if t < T_D2: return False, "den"
    return True, "den"
def s_do(img, d, t, sc):
    K, load = state(t)
    meters(d, K, load); circuit(d, t, K, load)
    n = 1 + (t >= T_D1 + 0.6) + (t >= T_D2 + 0.6)
    table(d, n)
# kiem: tai cac moc khung sheet / dung, so doc dung hang kho
assert reading(*state(T_D1 - 0.01)) == (E, 0.0) and reading(*state(T_D1)) == (1.06, 0.53)
assert reading(*state(T_D2 + 0.01)) == (1.429, 0.089)

# ---------------- canh 3: Dap an + rut ra ----------------
BASE, TOP = 1000, 480                                 # truc U: 0 -> BASE, 1,50 V -> TOP
def yU(U): return BASE - (BASE - TOP) * U / E
def s_dapan(img, d, t, sc):
    M = sc["M"]
    pill(d, "ĐÁP ÁN · 1,43 V, gần 1,50 V", 300, 1.0)
    d.line([(100, BASE), (980, BASE)], fill=NAVY, width=4)
    for x in range(100, 980, 36): d.line([(x, TOP), (x + 18, TOP)], fill=GRAY, width=4)
    bars = ((250, "Hở", E, GRAY), (540, "Xe", ROWS["xe"][3], ORANGE), (830, "Đèn", ROWS["den"][3], BLUE))
    for j, (cx, lab, U, col) in enumerate(bars):
        k = appear(t, 0.3 + 0.3 * j, 0.5); y = lerp(BASE, yU(U), k)
        d.rectangle([cx - 80, y, cx + 80, BASE], fill=col)
        text(d, (cx, BASE + 50), lab, 58, INK)
        if k >= 1: text(d, (cx, (y + BASE) / 2 + 40), vn(U), 58, WHITE)
    kg = appear(t, M[1] - 0.1, 0.45)                   # phan mat trong pin (E - U)
    if kg > 0:
        for cx, U, s, ly in ((540, ROWS["xe"][3], "0,44 V", (yU(ROWS["xe"][3]) + TOP) / 2), (830, ROWS["den"][3], "0,07 V", TOP - 50)):
            d.rectangle([cx - 80, TOP, cx + 80, yU(U)], fill=A(RED, 0.25 * kg), outline=A(RED, kg), width=4)
            text(d, (cx, ly), s, 58, DRED, alpha=kg)
        text(d, (W / 2, 1150), "phần thiếu: mất trong pin", 56, DRED, alpha=kg)
    kk = appear(t, M[1] + 2.6, 0.45)
    if kk > 0:
        card(d, (90, 1260, 990, 1360), fill=A(PEACH, kk), outline=A(ORANGE, kk), r=24, w=4)
        text(d, (W / 2, 1310), "Dòng lớn → mất nhiều", 58, DORANGE, alpha=kk)

# ---------------- canh 4: Bay (pin moi vs pin cu, cung 1,50 V) roi Chua noi duoc ----------------
def s_bay(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 240, 1040, 1010), fill=WHITE, outline=DRED, w=6)
    pill(d, "BẪY", 305, 1.0, DRED)
    q = "“1,50 V là pin còn tốt”"; f = F(60); lw = tw(d, q, f); yy = 410
    text(d, (W / 2, yy), q, 60, DRED)
    ks = clamp((t - 1.0) / 0.4)
    if ks > 0:
        x0 = W / 2 - lw / 2 - 6; d.line([(x0, yy + 30), (x0 + (lw + 12) * ks, yy + 30 - 64 * ks)], fill=A(DRED, 0.8), width=5)
    for x, c in ((560, "Mới"), (840, "Cũ")): text(d, (x, 540), c, 60, NAVY)
    d.line([(90, 590), (990, 590)], fill=LIGHT, width=4)
    text(d, (250, 670), "K mở", 58, INK); text(d, (560, 670), vn(E_MOI), 60, BLUE); text(d, (840, 670), vn(E), 60, BLUE)
    kx = appear(t, 0.2, 0.4)
    text(d, (250, 800), "K đóng", 58, INK)
    if kx > 0:
        text(d, (560, 800), vn(ROWS["moi"][3]), 60, BLUE, alpha=kx)
        text(d, (840, 800), vn(ROWS["xe"][3]), 60, DRED, alpha=kx)
    kv = appear(t, 3.2, 0.4)
    if kv > 0:
        card(d, (60, 1040, 1020, 1140), fill=A((236, 253, 243), kv), outline=A(GREEN, kv), r=24, w=4)
        text(d, (W / 2, 1090), "✓ Đo khi có dòng", 58, DGREEN, alpha=kv)
    k2 = appear(t, M[2] - 0.1, 0.45)
    if k2 > 0:
        y0 = 1180 + (1 - k2) * 30
        card(d, (40, y0, 1040, y0 + 380), fill=A(WHITE, k2), outline=A(NAVY, k2), w=6)
        pill(d, "CHƯA NÓI ĐƯỢC", y0 + 65, k2, NAVY)
        text(d, (W / 2, y0 + 220), "R động cơ có đổi?", 62, INK, alpha=k2)

# ---------------- canh 5: THU NGHI (cau chot o khung: hai den 16 Om song song -> 1,36 V, tu suy) ----------------
def s_end(img, d, t, sc):
    M = sc["M"]; k = appear(t, 0.15, 0.4)
    card(d, (40, 230, 1040, 1570), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, "THỬ NGHĨ", 305, k, ORANGE)
    text(d, (W / 2, 440), "Pin cũ này nối hai đèn 16 Ω", 60, INK, alpha=k)
    text(d, (W / 2, 530), "mắc song song.", 60, INK, alpha=k)
    text(d, (W / 2, 640), "Vôn kế chỉ bao nhiêu?", 64, DORANGE, alpha=k)
    bar(d, 730, t, 1.0, sc["T"] - 0.2, ORANGE, k)
    if k > 0:                                         # so do: pin - K dong - hai den song song; von ke "?" nhap nhay
        y1, y2, xl, xr = 930, 1250, 230, 900
        for a_, b_ in (((xl, y1), (xr, y1)), ((xl, y2), (xr, y2)), ((xl, y1), (xl, 1030)), ((xl, 1150), (xl, y2))):
            d.line([a_, b_], fill=WIRE, width=6)
        d.rectangle([xl - 35, 1030, xl + 35, 1150], fill=(90, 96, 120), outline=NAVY, width=4)
        for x in (640, 860):
            d.line([(x, y1), (x, y2)], fill=WIRE, width=6)
            d.ellipse([x - 55, 1035, x + 55, 1145], fill=(255, 244, 200), outline=NAVY, width=5)
            d.line([(x - 39, 1051), (x + 39, 1129)], fill=NAVY, width=4); d.line([(x - 39, 1129), (x + 39, 1051)], fill=NAVY, width=4)
        text(d, (750, 1300), "16 Ω  ·  16 Ω", 56, INK, alpha=k)
        text(d, (xl - 85, 1062), "+", 56, INK, alpha=k); text(d, (xl - 85, 1120), "−", 56, INK, alpha=k)   # cuc pin
        d.rectangle([xl - 35, 1030, xl + 35, 1050], fill=NAVY)                                             # cuc + (dau tren)
        d.rectangle([500, y1 - 16, 580, y1 + 16], fill=WHITE)                                               # khoa K dong tren day tren
        for x in (505, 575): d.ellipse([x - 11, y1 - 11, x + 11, y1 + 11], fill=WHITE, outline=NAVY, width=5)
        d.line([(505, y1), (575, y1)], fill=NAVY, width=7)
        text(d, (540, y1 - 60), "K", 56, INK, alpha=k)
        d.line([(420, y1), (420, 1010)], fill=WIRE, width=5); d.line([(420, 1170), (420, y2)], fill=WIRE, width=5)   # von ke song song
        card(d, (300, 1010, 540, 1170), fill=(70, 78, 100), r=20)
        card(d, (325, 1040, 515, 1140), fill=LCD, r=12)
        if int(t / 0.8) % 2 == 0: text(d, (420, 1092), "? V", 62, LCDT, alpha=k)
    kh = appear(t, M[0] + 3.0, 0.5)
    if kh > 0:
        card(d, (90, 1380, 990, 1520), fill=A(PEACH, kh), outline=A(ORANGE, kh), r=24, w=4)
        text(d, (W / 2, 1450), "Gợi ý: r ≈ 0,8 Ω", 58, DORANGE, alpha=kh)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    out = [(h["t0"] + T_HK, "tap"), (h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding")]
    out += [(do["t0"] + T_D1, "tap"), (do["t0"] + T_D2, "tap")]
    out += [(da["t0"] + 0.1, "ding"), (b["t0"] + 1.0, "buzz"), (e["t0"] + 0.15, "open")]
    return out

CLIP = dict(id="tn-l11-do-sdd-pin-03", header="VẬT LÍ 11 · THÍ NGHIỆM", footer="Đo suất điện động · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Pin cũ và xe đồ chơi", draw=s_hook, tail=0.3, caps=[
   ("Pin cũ: hở mạch rồi chạy xe.", 3.8),
   ("Dừng lại, tự đoán.", 6.0)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.7, caps=[
   ("K mở, chưa có dòng.", 2.6),
   ("Đóng K, xe ì ạch.", 2.6),
   ("Mở K, thay bằng đèn nhỏ.", 2.9),
   ("Đóng K lại.", 2.5)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=1.2, caps=[
   ("Đèn kéo dòng nhỏ hơn xe.", 3.4),
   ("Pin có điện trở trong.", 3.6)]),
 dict(key="bay", title="Bẫy và giới hạn", draw=s_bay, tail=0.4, caps=[
   ("Bẫy thường gặp.", 2.5),
   ("Có tải mới lộ pin yếu.", 3.4),
   ("Động cơ coi như điện trở.", 4.0)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.6, caps=[
   ("Dừng lại, tự trả lời.", 7.2)]),
])
