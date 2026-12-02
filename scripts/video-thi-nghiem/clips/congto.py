# Clip: congto - cong to nhay so khi chi bat am dien (nhom B vi_du, 02/12/2026). Dung chung 2 hop:
#   tn-l11-nang-luong-dien-01 (L11 bai 44: am 1800 W, 10 phut, 1234,5 -> 1234,8 kWh, +0,3)
#   tn-l9-congsuat-02        (L9 bai 91: am 1000 W, 30 phut, 1234,6 -> 1235,1 kWh, +0,5)
# Hai kho khac so -> clip ve HAI NHA canh nhau, moi nha mot am, so lay nguyen tu tung kho (_kiem_so()); khong hop nao
#   bi mau thuan. Chi dung kien thuc KHTN 9: kWh, W, "so dien", A = P.t (kW, h). Khong J, khong UIt.
# Du doan (K10): nha nao cong to tang nhieu so hon? -> nha am 1000 W (+0,5 > +0,3): bay hien_tuong_hay_sai[0] ca hai kho
#   ("nghi cong to dem cong suat W"). So giua chung tren cong to = san(so dau + P.t), tu suy tu mo_hinh hai kho.
# Bay: L11 so_lieu_mau hang 2 (1,8 kW, 20 phut, 0,6 kWh) - hien_tuong_hay_sai[1] L11 / [1] L9 (khong doi phut ra gio).
# THU NGHI = cau_chot khung web (v2, 03/12): chi bat am 1800 W, cong to tang 1,5 so (so voi luc bat) sau bao lau? -> 50 phut
#   (tu suy: 1,5/1,8 h = 5/6 h; hoac 0,3 so moi 10 phut x 5). 50 phut KHONG hien trong clip (dong ho chi toi 30).
#   v1 hoi 1,2 so = gap doi 0,6 cua Bay -> doi theo gop y cong B.
#   Tranh Cau 3 L9 (0,6 so / 30 phut -> P) : khong dung 0,6 trong cau chot.
import copy, json, math, os
from engine import *

P_A, T_A, A0_A, A1_A = 1.8, 10, 1234.5, 1234.8      # kho L11 (kW, phut, kWh truoc, sau)
P_B, T_B, A0_B, A1_B = 1.0, 30, 1234.6, 1235.1      # kho L9
BAY_P, BAY_T, BAY_A = 1.8, 20, 0.6                  # kho L11 so_lieu_mau hang 2
CHOT_A, CHOT_T = 1.5, 50                           # tu suy (khong hien trong clip)
def vn(x, nd=1): return f"{x:.{nd}f}".replace(".", ",")


def _kiem_so():
    kd = os.path.join(HERE, "..", "..", "content", "thi-nghiem")
    k11 = json.load(open(os.path.join(kd, "tn-l11-nang-luong-dien-01.json")))
    k9 = json.load(open(os.path.join(kd, "tn-l9-congsuat-02.json")))
    assert k11["so_lieu_mau"]["hang"][0][:3] == [P_A, T_A, 0.3]
    assert k11["so_lieu_mau"]["hang"][1][:3] == [BAY_P, BAY_T, BAY_A]
    assert "1234,5" in k11["cac_buoc"]["lam"][1] and "1234,8" in k11["cac_buoc"]["quan_sat"][0]
    assert k9["so_lieu_mau"]["hang"][0] == [P_B * 1000, T_B / 60, A0_B, A1_B, 0.5]
    assert abs(A0_A + P_A * T_A / 60 - A1_A) < 1e-9 and abs(A0_B + P_B * T_B / 60 - A1_B) < 1e-9
    assert abs(CHOT_A / P_A * 60 - CHOT_T) < 1e-9 and CHOT_T > T_B
_kiem_so()

BODY = (70, 78, 100); SCREEN = (220, 240, 225); SCR_INK = (20, 60, 30)
DGREEN = (21, 110, 55); DRED = (185, 28, 28); DPURP = (76, 29, 149)
CA, CB = (194, 65, 12), (29, 78, 216)          # mau am A (cam dam), am B (xanh dam) - chi dung tu canh Tien hanh
FS, FL = 56, 62
CX = (285, 795)


def doc(a0, p, phut):  # so cong to hien (lam tron xuong 0,1 kWh)
    return math.floor((a0 + p * phut / 60) * 10 + 1e-6) / 10


def kettle(d, cx, cy, on, t, col=NAVY):
    # than am: hinh thang, nap, voi, quai, de; den bao do khi bat; hoi nuoc khi bat
    d.polygon([(cx - 95, cy + 95), (cx + 95, cy + 95), (cx + 75, cy - 75), (cx - 75, cy - 75)], fill=WHITE, outline=col, width=6)
    d.rounded_rectangle([cx - 60, cy - 100, cx + 60, cy - 72], radius=10, fill=col)
    d.polygon([(cx - 80, cy - 40), (cx - 150, cy - 70), (cx - 140, cy - 52), (cx - 86, cy - 10)], fill=col)
    d.arc([cx + 50, cy - 70, cx + 150, cy + 70], 270, 90, fill=col, width=14)
    d.rounded_rectangle([cx - 110, cy + 95, cx + 110, cy + 125], radius=10, fill=BODY)
    dot(d, cx, cy + 45, 14, (220, 38, 38) if on else (200, 200, 205))
    if on:
        for j in range(3):
            ph = (t * 0.9 + j / 3) % 1.0
            x0 = cx - 30 + 30 * j; y0 = cy - 110 - ph * 70
            a = 0.55 * (1 - ph)
            pts = [(x0 + 10 * math.sin(6.28 * (s / 6 + ph)), y0 - 7 * s) for s in range(7)]
            d.line(pts, fill=A((150, 160, 180), a), width=7, joint="curve")


def meter(d, cx, y, val, col=NAVY, alpha=1.0):
    card(d, (cx - 235, y, cx + 235, y + 160), fill=A(BODY, alpha), r=22)
    card(d, (cx - 210, y + 25, cx + 90, y + 135), fill=A(SCREEN, alpha), r=12)
    text(d, (cx - 60, y + 80), vn(val), 66, SCR_INK, alpha=alpha)
    text(d, (cx + 160, y + 80), "kWh", FS, WHITE, alpha=alpha)


def homes(d, t, phut, colored, show_time=False):
    for j, (cx, p, tt, a0) in enumerate(((CX[0], P_A, T_A, A0_A), (CX[1], P_B, T_B, A0_B))):
        col = (CA, CB)[j] if colored else NAVY
        card(d, (cx - 250, 250, cx + 250, 1000), fill=WHITE, outline=A(col, 1.0) if colored else LIGHT, w=4)
        lab = f"{'AB'[j]} · {int(p * 1000)} W"
        pw = tw(d, lab, F(FL)) + 60
        card(d, (cx - pw / 2, 275, cx + pw / 2, 365), fill=col, r=40)
        text(d, (cx, 320), lab, FL, WHITE)
        on = phut is not None and 0 < phut < tt
        kettle(d, cx, 520, on, t, col)
        if show_time: text(d, (cx, 705), f"bật {tt} phút", FS, INK)
        else: text(d, (cx, 705), "BẬT" if on else "TẮT", FS, (220, 38, 38) if on else MUTED)
        v = doc(a0, p, min(phut or 0, tt))
        meter(d, cx, 780, v, col)


# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    homes(d, t, None, False, show_time=True)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1040 + (1 - a) * 40
    card(d, (26, y0, 1054, y0 + 560), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pw = tw(d, "DỰ ĐOÁN", F(FS)) + 60
    card(d, (W / 2 - pw / 2, y0 + 22, W / 2 + pw / 2, y0 + 102), fill=A(PURPLE, a), r=40)
    text(d, (W / 2, y0 + 62), "DỰ ĐOÁN", FS, WHITE, alpha=a)
    text(d, (W / 2, y0 + 180), "Công tơ nhà nào", FL, INK, alpha=a)
    text(d, (W / 2, y0 + 265), "tăng nhiều số hơn?", FL, INK, alpha=a)
    tc, tend = M[1] + 0.3, sc["T"] - 0.1
    if t > tc:
        p = clamp((t - tc) / (tend - tc))
        d.rounded_rectangle([110, y0 + 390, 970, y0 + 480], radius=45, fill=A((237, 233, 254), a))
        if p < 1: d.rounded_rectangle([110, y0 + 390, 110 + max(90, 860 * (1 - p)), y0 + 480], radius=45, fill=A(DPURP, a))


# ---------------- canh 2: Tien hanh (tua nhanh) ----------------
T_BAT = 0.9
def phut_do(t, sc):
    t10 = sc["M"][1] + 0.1
    return clamp((t - T_BAT) / (t10 - T_BAT) * T_A, 0, T_B)


def clock(d, cx, cy, phut, k=1.0):
    d.ellipse([cx - 62, cy - 62, cx + 62, cy + 62], fill=A(WHITE, k), outline=A(NAVY, k), width=7)
    ang = math.radians(-90 + 360 * (phut % 60) / 60)
    d.line([(cx, cy), (cx + 48 * math.cos(ang), cy + 48 * math.sin(ang))], fill=A(ORANGE, k), width=8)
    dot(d, cx, cy, 8, NAVY)


def s_do(img, d, t, sc):
    ph = phut_do(t, sc)
    homes(d, t, ph if t >= T_BAT else None, True)
    card(d, (180, 1080, 900, 1300), fill=WHITE, outline=LIGHT, w=4)
    clock(d, 330, 1190, ph)
    text(d, (600, 1190), f"{int(ph)} phút", 76, NAVY)
    # thanh thoi gian hai am (0..30 phut)
    for j, (tt, col) in enumerate(((T_A, CA), (T_B, CB))):
        y = 1380 + j * 90
        d.rounded_rectangle([140, y - 22, 940, y + 22], radius=22, fill=(236, 232, 224))
        w_ = 800 * min(ph, tt) / T_B
        if w_ > 4: d.rounded_rectangle([140, y - 22, 140 + max(44, w_), y + 22], radius=22, fill=col)
        text(d, (90, y), "AB"[j], FS, col)


def _kiem_dong_bo():
    c = copy.deepcopy(CLIP); build(c)
    sc = [s for s in c["scenes"] if s["key"] == "do"][0]; bad = []
    t30 = T_BAT + 3 * (sc["M"][1] + 0.1 - T_BAT)
    if t30 > sc["T"] - 0.3: bad.append(("chua toi 30 phut", round(t30, 2), sc["T"]))
    if abs(phut_do(sc["M"][2] + 0.1, sc) - T_A * 2) > 6: bad.append(("cap3 lech", phut_do(sc["M"][2], sc)))
    return bad


# ---------------- canh 3: Ket qua (do thi so tang theo phut) ----------------
GX0, GX1, GY0, GY1 = 200, 960, 330, 900          # truc: x 0..30 phut, y 0..0,5 kWh
def gx(m): return GX0 + (GX1 - GX0) * m / 30
def gy(a): return GY1 - (GY1 - GY0) * a / 0.5


def graph(d, k_draw, alpha=1.0):
    card(d, (40, 250, 1040, 1010), fill=WHITE, outline=LIGHT, w=3)
    d.line([(GX0, GY0 - 30), (GX0, GY1)], fill=NAVY, width=5)
    d.line([(GX0, GY1), (GX1 + 30, GY1)], fill=NAVY, width=5)
    text(d, (GX0 + 20, 290), "kWh", FS, INK, anchor="lm")
    for m in (10, 20, 30): text(d, (gx(m), GY1 + 50), str(m), FS, INK)
    text(d, (GX0 - 25, GY1 + 50), "0", FS, INK, anchor="rm")
    text(d, (GX1 + 10, GY1 - 45), "phút", FS, INK, anchor="rm")
    for p, tt, col in ((P_A, T_A, CA), (P_B, T_B, CB)):
        mm = 30 * k_draw
        pts = [(gx(0), gy(0))]
        m1 = min(mm, tt); pts.append((gx(m1), gy(p * m1 / 60)))
        if mm > tt: pts.append((gx(mm), gy(p * tt / 60)))
        d.line(pts, fill=col, width=10, joint="curve")
        if k_draw >= 1:
            a = p * tt / 60
            y_lab = gy(a) - 45
            text(d, (GX1 - 70, y_lab), "+" + vn(a), FL, col)
    if k_draw >= 1:
        text(d, (gx(5) + 10, gy(0.32) - 14), "1800 W", FS, CA, anchor="lm")
        text(d, (gx(20), gy(0.22) + 70), "1000 W", FS, CB)


def pill(d, s, y, a, color=NAVY, size=FS):
    pw = tw(d, s, F(size)) + 64
    card(d, (W / 2 - pw / 2, y - 44, W / 2 + pw / 2, y + 44), fill=A(color, a), r=40)
    text(d, (W / 2, y), s, size, WHITE, alpha=a)


def s_dapan(img, d, t, sc):
    M = sc["M"]
    graph(d, ease((t - 0.3) / 1.6))
    k = appear(t, M[1] - 0.1, 0.45)
    if k > 0: pill(d, "ĐÁP ÁN · ấm 1000 W", 1110, k, DGREEN, FL)


# ---------------- canh 4: Rut ra ----------------
def s_rutra(img, d, t, sc):
    M = sc["M"]
    graph(d, 1.0)
    # nhap nhay tam giac do doc 10 phut dau cua hai duong
    pul = 0.5 + 0.5 * math.sin(t * 4.0)
    for p, col in ((P_A, CA), (P_B, CB)):
        x1, y1 = gx(10), gy(p * 10 / 60)
        d.line([(gx(0), gy(0)), (x1, gy(0)), (x1, y1)], fill=A(col, 0.35 + 0.5 * pul), width=6)
    k1 = appear(t, 0.3, 0.45)
    card(d, (40, 1060, 1040, 1250), fill=A((236, 253, 243), k1), outline=A(GREEN, k1), w=5)
    text(d, (W / 2, 1155), "Công tơ đếm kWh, không đếm W", FL, DGREEN, alpha=k1)
    k2 = appear(t, M[1] - 0.1, 0.45)
    if k2 > 0:
        card(d, (40, 1300, 1040, 1560), fill=A(WHITE, k2), outline=A(NAVY, k2), w=5)
        text(d, (W / 2, 1370), "Chưa nói được:", FL, NAVY, alpha=k2)
        text(d, (W / 2, 1470), "lẻ dưới 0,1 kWh", FL, INK, alpha=k2)


# ---------------- canh 5: Bay (hai khung canh nhau) ----------------
BAY_R = 3.8
def s_bay(img, d, t, sc):
    a1 = appear(t, 0.3, 0.45)
    pw = tw(d, "BẪY", F(FS)) + 64
    card(d, (W / 2 - pw / 2, 262, W / 2 + pw / 2, 342), fill=A(DRED, a1), r=40)
    text(d, (W / 2, 302), "BẪY", FS, WHITE, alpha=a1)
    kettle(d, W / 2, 500, True, t, CA)
    text(d, (W / 2, 690), "1800 W = 1,8 kW", FL, CA, alpha=a1)
    card(d, (40, 760, 530, 1540), fill=A(WHITE, a1), outline=A(DRED, a1), w=5)
    text(d, (285, 830), "nghĩ", FS, DRED, alpha=a1)
    text(d, (285, 980), "1,8 × 20", FL, INK, alpha=a1)
    text(d, (285, 1090), "= 36 số", FL, DRED, alpha=a1)
    d.line([(150, 1090), (420, 1090)], fill=A(DRED, a1), width=7)
    text(d, (285, 1440), "✗", 96, DRED, alpha=a1)
    a2 = appear(t, BAY_R, 0.45)
    if a2 > 0:
        card(d, (550, 760, 1040, 1540), fill=A(WHITE, a2), outline=A(DGREEN, a2), w=5)
        text(d, (795, 830), "đúng", FS, DGREEN, alpha=a2)
        text(d, (795, 960), "20 phút = 1/3 h", FS, INK, alpha=a2)
        text(d, (795, 1070), "1,8 × 1/3", FL, INK, alpha=a2)
        text(d, (795, 1180), "= " + vn(BAY_A) + " số", FL, DGREEN, alpha=a2)
        text(d, (795, 1440), "✓", 96, DGREEN, alpha=a2)


# ---------------- canh 6: Chot + THU NGHI ----------------
END_Q, END_C = 0.2, 3.0
def s_end(img, d, t, sc):
    k0 = appear(t, END_C, 0.5)
    card(d, (50, 262, 1030, 412), fill=A((236, 253, 243), k0), outline=A(GREEN, k0), w=6)
    text(d, (W / 2, 337), "Số công tơ là điện năng", FS, DGREEN, alpha=k0)
    k1 = appear(t, END_Q, 0.5)
    card(d, (40, 450, 1040, 1580), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pw = tw(d, "THỬ NGHĨ", F(FS)) + 60
    card(d, (W / 2 - pw / 2, 478, W / 2 + pw / 2, 558), fill=A(ORANGE, k1), r=40)
    text(d, (W / 2, 518), "THỬ NGHĨ", FS, WHITE, alpha=k1)
    text(d, (W / 2, 650), "Chỉ bật ấm 1800 W:", FL, INK, alpha=k1)
    text(d, (W / 2, 740), "tăng 1,5 số sau bao lâu?", FL, INK, alpha=k1)
    if k1 > 0.5: kettle(d, 300, 1010, True, t, CA)
    card(d, (520, 900, 990, 1120), fill=A(BODY, k1), r=22)
    card(d, (545, 930, 965, 1090), fill=A(SCREEN, k1), r=12)
    text(d, (755, 1010), "+1,5 kWh", 66, SCR_INK, alpha=k1)
    clock(d, 420, 1330, 0, k1)
    text(d, (640, 1330), "? phút", 76, ORANGE, alpha=k1)


def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, r, b, e = sc["hook"], sc["do"], sc["dapan"], sc["rutra"], sc["bay"], sc["end"]
    out = [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.1, "ding"), (do["t0"] + T_BAT, "tap"),
           (do["t0"] + do["M"][1] + 0.1, "tick"), (do["t0"] + T_BAT + 3 * (do["M"][1] + 0.1 - T_BAT), "tick"),
           (da["t0"] + da["M"][1] - 0.1, "ding"), (r["t0"] + r["M"][1] - 0.1, "tap"), (b["t0"] + 0.3, "buzz"),
           (b["t0"] + BAY_R, "tap"), (e["t0"] + END_Q + 0.1, "open")]
    return out


CLIP = dict(id="tn-l11-nang-luong-dien-01", header="VẬT LÍ · VÍ DỤ ĐỜI SỐNG", footer="Điện năng · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Hai ấm, hai công tơ", draw=s_hook, tail=0.3, caps=[
   ("Mỗi nhà chỉ bật một ấm.", 3.4),
   ("Dừng lại, tự đoán.", 5.4)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.4, caps=[
   ("Bật cùng lúc, tua nhanh.", 3.0),
   ("Ấm A tắt lúc 10 phút.", 3.4),
   ("Ấm B chạy đủ 30 phút.", 3.4)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("So hai đường đi lên.", 3.0),
   ("Ít oát hơn mà tốn hơn.", 3.8)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.2, caps=[
   ("Dốc hơn: ấm nhiều oát hơn.", 3.4),
   ("Còn bỏ ngỏ.", 3.6)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Ấm A bật 20 phút.", 3.5),
   ("Phút phải đổi ra giờ.", 3.4)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.2, caps=[
   ("Dừng lại, tự tính.", 6.4)]),
])

_b = _kiem_dong_bo(); assert not _b, _b
