# Clip: tn-l11-cuong-do-dong-dien-03 - Electron troi rat cham ma den sang gan nhu tuc thi (nhom C vi_du, 2/12/2026)
# So lieu tu content/thi-nghiem/tn-l11-cuong-do-dong-dien-03.json (_kiem_so() doi chieu):
#   S = 1,5 mm2, n = 8,5e28, e = 1,6e-19 -> Sne = 2,04e4 C/m; so_lieu_mau I = 1 A -> v = 0,049 mm/s; I = 10 A -> 0,49 mm/s.
#   Day tu cong tac toi den 5 m (Du doan mo bai cua bai). rut_ra: dien truong lan gan toc do anh sang, moi electron cung troi.
# Ca tu suy (ghi vao ghi_chu kho): electron o cong tac toi den: 5 m / 0,049 mm/s ~ 102 000 s ~ 28 gio (~ 1 ngay);
#   tin hieu: 5 m / 3e8 m/s ~ 1,7e-8 s -> "~ 2.10^-8 s" (tin hieu that trong day cham hon anh sang chut, van co 1e-8 s).
#   20 s troi 20 . 0,049 = 0,98 mm (chua toi 1 mm).
# v2 (gop y kiem-v1): Du doan doi sang "dong mach 20 s, cham cam troi bao xa?" -> chua toi 1 mm (0,98 mm); 28 gio la ket qua.
# Thu nghi (= cau_chot khung web), ca KHONG co trong bang hop: day 4 mm2, 16 A, van 5 m -> Sne = 5,44e4 C/m,
#   v = 16/5,44e4 = 0,29 mm/s, t = 5/2,94e-4 = 17 000 s ~ 4,7 gio. So 4,7 / 0,29 KHONG hien tren man.
#   Nhieu: 1,8 gio (quen doi S: 16 A tren 1,5 mm2, 0,78 mm/s), 28 gio (coi v khong doi), 76 gio (doi S, quen doi I).
# So mu ve bang chu that 70 % co (khong dung ky tu chi so tren) - ham p10().
# Chieu: nguon dat ben trai, cuc AM o tren noi cong tac -> electron troi tren day tren sang PHAI toi den; dong dien I
#   (chieu hat duong, tu cuc + qua mach ngoai ve cuc -) tren day tren sang TRAI. Kiem bang hang so DIR_E/DIR_I.
from engine import *

S_M2, N_CU, E_C = 1.5e-6, 8.5e28, 1.6e-19
L_DAY = 5.0; C_LIGHT = 3e8
SNE = S_M2 * N_CU * E_C
V1 = 1 / SNE; V10 = 10 / SNE                                       # m/s
DIR_I_TOP = -1                                                     # dong dien tren day tren: sang trai (x giam)
DIR_E_TOP = +1                                                     # electron troi tren day tren: sang phai
assert DIR_E_TOP == -DIR_I_TOP                                     # electron troi nguoc chieu dong dien

def _kiem_so():
    import json
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l11-cuong-do-dong-dien-03.json")))
    tp = {p["ky_hieu"]: p for p in k["tham_so"]}
    assert tp["n"]["gia_tri"] == N_CU and tp["e"]["gia_tri"] == E_C and tp["S"]["mac_dinh"] == 1.5
    h = {r[0]: r for r in k["so_lieu_mau"]["hang"]}
    assert h[1][2] == 0.049 and h[10][2] == 0.49
    assert f"{SNE:.3g}" == "2.04e+04" and f"{V1 * 1000:.3f}" == "0.049" and f"{V10 * 1000:.2f}" == "0.49"
    assert f"{L_DAY / V1:.3g}" == "1.02e+05" and round(L_DAY / V1 / 3600) == 28           # du doan: ~28 gio
    S4 = 4e-6 * N_CU * E_C; v4 = 16 / S4
    assert tp["S"]["min"] <= 4 <= tp["S"]["max"] and f"{S4:.3g}" == "5.44e+04" and f"{v4 * 1000:.2f}" == "0.29"
    assert f"{L_DAY / v4:.3g}" == "1.7e+04" and f"{L_DAY / v4 / 3600:.1f}" == "4.7"          # cau chot
    assert f"{L_DAY / (16 / SNE) / 3600:.1f}" == "1.8" and round(L_DAY / (1 / S4) / 3600) == 76 # nhieu
    assert round(L_DAY / C_LIGHT * 1e8) == 2                                                # ~2.10^-8 s
    assert f"{20 * V1 * 1000:.2f}" == "0.98"
    assert "lan gần tốc độ ánh sáng" in " ".join(k["cac_buoc"]["rut_ra"])
_kiem_so()

DRED = (185, 28, 28); DGREEN = (21, 110, 55); DBLUE = (29, 78, 216); DORANGE = (176, 64, 8)
CE = (37, 99, 235); CE_OFF = (150, 160, 190); MARK = (234, 88, 12); GLOW = (250, 204, 21); CU = (247, 214, 186)

def p10(d, cx, cy, pre, ex, post, size, color=INK, alpha=1.0):
    """pre + so mu ex (chu that 70 % co, nang len) + post, can giua tai cx."""
    fb, fs = F(size), F(round(size * 0.7))
    parts = [(pre, fb, 0), (ex, fs, -size * 0.36), (post, fb, 0)]
    x = cx - sum(tw(d, s, f) for s, f, _ in parts) / 2
    for s, f, dy in parts:
        if s: dtext(d, (x, cy + dy), s, f, color, alpha, "lm"); x += tw(d, s, f)

def pill(d, cx, cy, s, col, a=1.0, size=56):
    pw = tw(d, s, F(size)) + 64
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(col, a), r=40)
    text(d, (cx, cy), s, size, WHITE, alpha=a)

# ---------------- mach: nguon trai (cuc am tren), cong tac tren, den phai ----------------
XL, XR, YT, YBT = 130, 950, 440, 880
SW0, SW1 = 230, 330                    # cong tac tren day tren
BAT_M, BAT_P = 640, 680                # ban cuc am (ngan, day) / cuc duong (dai, mong)
LAMP = (XR, 660); LR = 58
# duong vong theo chieu electron troi: tu cong tac -> phai -> xuong -> trai -> len (vao cuc duong, qua nguon toi cuc am)
PATH = [(SW1, YT), (XR, YT), (XR, YBT), (XL, YBT), (XL, YT), (SW0, YT)]
def _plen():
    segs = []; tot = 0.0
    for a, b in zip(PATH, PATH[1:]):
        L = math.dist(a, b); segs.append((a, b, tot, L)); tot += L
    return segs, tot
SEGS, PTOT = _plen()
def at(u):
    u = u % PTOT
    for a, b, s0, L in SEGS:
        if u <= s0 + L: k = (u - s0) / L; return a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, ((b[0] - a[0]) / L, (b[1] - a[1]) / L)
    a, b = PATH[-2], PATH[-1]; return b[0], b[1], (1, 0)
U_LAMP = (XR - SW1) + (LAMP[1] - YT)                       # quang duong tu cong tac toi den theo chieu troi
DOTS = [u for u in [40 + 44 * i for i in range(int(PTOT / 44))]
        if not (BAT_M - 30 < at(u)[1] < BAT_P + 30 and at(u)[0] == XL) and not (abs(at(u)[1] - LAMP[1]) < LR + 4 and at(u)[0] == XR)]
U_MARK = 30

def circuit(d, closed=1.0, lit=0.0, front=-1.0, show_mark=True, labels=True):
    """front: quang duong (px) dien truong da lan tu cong tac (ca hai phia); -1 = chua dong."""
    # day
    for (a, b) in zip(PATH, PATH[1:]):
        if a[1] == b[1] == YT and a[0] == XL: continue
        d.line([a, b], fill=NAVY, width=7)
    d.line([(XL, YT), (SW0, YT)], fill=NAVY, width=7)
    if front > 0:                                         # vet dien truong da lan (vang)
        for u0, u1 in ((0, min(front, PTOT)), (PTOT - min(front, PTOT), PTOT)):
            pts = [at(u)[:2] for u in [u0 + (u1 - u0) * i / 60 for i in range(61)]]
            d.line(pts, fill=A(GLOW, 0.55), width=22)
    # nguon (cuc am tren: ban ngan day; cuc duong duoi: ban dai mong)
    d.rectangle([XL - 40, BAT_M - 30, XL + 40, BAT_P + 30], fill=BG)
    d.line([(XL - 28, BAT_M), (XL + 28, BAT_M)], fill=NAVY, width=14)
    d.line([(XL - 58, BAT_P), (XL + 58, BAT_P)], fill=NAVY, width=6)
    text(d, (XL + 75, BAT_M - 22), "−", 72, INK); text(d, (XL + 80, BAT_P + 26), "+", 64, INK)
    # cong tac
    d.rectangle([SW0 + 6, YT - 10, SW1 - 6, YT + 10], fill=BG)
    dot(d, SW0, YT, 11, NAVY); dot(d, SW1, YT, 11, NAVY)
    ang = math.radians(32 * (1 - closed))
    d.line([(SW0, YT), (SW0 + (SW1 - SW0) * math.cos(ang), YT - (SW1 - SW0) * math.sin(ang))], fill=NAVY, width=9)
    # den
    if lit > 0: d.ellipse([LAMP[0] - 120, LAMP[1] - 120, LAMP[0] + 120, LAMP[1] + 120], fill=A(GLOW, 0.45 * lit))
    d.ellipse([LAMP[0] - LR, LAMP[1] - LR, LAMP[0] + LR, LAMP[1] + LR], fill=mix(WHITE, (255, 240, 150), lit), outline=NAVY, width=6)
    q = LR * 0.7
    for s in (1, -1): d.line([(LAMP[0] - q, LAMP[1] - s * q), (LAMP[0] + q, LAMP[1] + s * q)], fill=NAVY, width=5)
    # electron
    for u in DOTS:
        x, y, (tx, ty) = at(u)
        on = front > 0 and (u <= front or u >= PTOT - front)
        dot(d, x, y, 9, CE if on else CE_OFF)
        if on: d.line([(x + tx * 12, y + ty * 12), (x + tx * 26, y + ty * 26)], fill=CE, width=4)
    if show_mark:
        x, y, _ = at(U_MARK); dot(d, x, y, 10, MARK); d.ellipse([x - 22, y - 22, x + 22, y + 22], outline=MARK, width=6)
    if labels:
        text(d, (280, 340), "công tắc", 56, INK)
        text(d, (LAMP[0] - LR - 26, LAMP[1]), "đèn", 56, INK, anchor="rm")
        arrow(d, (640, 380), (930, 380), GRAY, w=4, head=16); arrow(d, (640, 380), (350, 380), GRAY, w=4, head=16)
        text(d, (640, 380), " 5 m ", 56, INK)

def circuit_cap(d, y=990):
    text(d, (W / 2, y), "dây đồng 1,5 mm² · dòng 1 A", 58, INK)

# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    circuit(d, closed=0.0)
    circuit_cap(d)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1070 + (1 - a) * 30
    card(d, (50, y0, 1030, y0 + 500), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, W / 2, y0 + 70, "DỰ ĐOÁN", PURPLE, a)
    text(d, (W / 2, y0 + 180), "Đóng mạch 20 giây.", 58, INK, alpha=a)
    text(d, (W / 2, y0 + 280), "Chấm cam trôi được bao xa?", 58, PURPLE, alpha=a)
    p = clamp((t - M[1] - 0.4) / (sc["T"] - 0.3 - M[1] - 0.4))
    card(d, (120, y0 + 365, 960, y0 + 465), fill=A(WHITE, a), outline=A(GRAY, a), r=24, w=4)
    if p < 1: card(d, (120, y0 + 365, 120 + 840 * (1 - p), y0 + 465), fill=A(PURPLE, a), r=24)

# ---------------- canh 2: dong cong tac ----------------
C0, C1, F0, F1 = 0.2, 0.6, 0.6, 2.2     # dong cong tac, roi dien truong lan het vong trong [F0, F1]
def s_run(img, d, t, sc):
    M = sc["M"]
    closed = ease(clamp((t - C0) / (C1 - C0)))
    front = -1 if t < F0 else (PTOT / 2 + 30) * clamp((t - F0) / (F1 - F0))
    lit = clamp((front - U_LAMP) / 120) if front > 0 else 0.0
    circuit(d, closed=closed, lit=lit, front=front)
    kt = appear(t, 1.5, 0.4)
    if kt > 0:
        card(d, (90, 1010, 990, 1270), fill=A(WHITE, kt), outline=A(NAVY, kt), r=26, w=5)
        text(d, (W / 2, 1075), "Đèn sáng sau", 60, NAVY, alpha=kt)
        p10(d, W / 2, 1185, "≈ 2·10", "−8", " s", 80, NAVY, kt)
    ka = appear(t, M[1] + 0.6, 0.4)
    if ka > 0:                                             # chieu: I sang trai, electron sang phai (tren day tren)
        xa, xb = 330, 690
        xm, hl = (xa + xb) / 2, (xb - xa) / 2
        arrow(d, (xm - DIR_I_TOP * hl, 520), (xm + DIR_I_TOP * hl, 520), A(RED, ka), w=9, head=26)
        text(d, (xm, 590), "chiều dòng điện", 56, RED, alpha=ka)
        arrow(d, (xm - DIR_E_TOP * hl, 680), (xm + DIR_E_TOP * hl, 680), A(CE, ka), w=9, head=26)
        text(d, (xm, 750), "electron trôi", 56, DBLUE, alpha=ka)

# ---------------- canh 3: phong to 1 mm day ----------------
PXMM = 800; RX0 = 140                      # 1 mm = 800 px; vach 0 o x = 140
Z_R0, Z_R1, Z_F0, Z_F1 = 0.4, 1.4, 3.2, 6.0  # 0 -> 1 s that (that toc), dung, tua 1 -> 20 s
def zoom_real(t):
    if t < Z_R0: return 0.0
    if t < Z_R1: return (t - Z_R0) / (Z_R1 - Z_R0)
    if t < Z_F0: return 1.0
    return 1.0 + 19.0 * clamp((t - Z_F0) / (Z_F1 - Z_F0))

import random as _rnd
_rr = _rnd.Random(7)
ZDOTS = [(_rr.uniform(-1.2, 1.2), _rr.uniform(560, 720)) for _ in range(46)]

def s_zoom(img, d, t, sc):
    tr = zoom_real(t); dx = V1 * 1000 * tr * PXMM * DIR_E_TOP
    card(d, (60, 500, 1020, 780), fill=CU, outline=DORANGE, r=30, w=5)
    for x0, y in ZDOTS:
        x = RX0 + ((x0 * PXMM + dx + 200) % 1240) - 200
        if 80 < x < 1000: dot(d, x, y, 13, CE)
    xm = RX0 + dx; dot(d, xm, 640, 14, MARK); d.ellipse([xm - 30, 610, xm + 30, 670], outline=MARK, width=7)
    d.line([(RX0, 820), (RX0 + PXMM, 820)], fill=NAVY, width=5)
    for k, lab in ((0, "0"), (0.5, "0,5"), (1, "1 mm")):
        x = RX0 + k * PXMM; d.line([(x, 805), (x, 850)], fill=NAVY, width=5)
        text(d, (x, 895), lab, 56, INK)
    for k in range(1, 10):
        if k != 5: d.line([(RX0 + k * PXMM / 10, 810), (RX0 + k * PXMM / 10, 832)], fill=NAVY, width=3)
    card(d, (720, 330, 1020, 430), fill=WHITE, outline=NAVY, r=24, w=4)
    text(d, (870, 380), f"t = {int(tr + 1e-6)} s", 58, INK)
    k1 = appear(t, Z_R1 + 0.8, 0.4)
    if k1 > 0: text(d, (W / 2, 1010), "1 s → 0,049 mm", 60, DBLUE, alpha=k1)
    k2 = appear(t, Z_F1, 0.4)
    if k2 > 0: text(d, (W / 2, 1120), "20 s → 0,98 mm", 60, DBLUE, alpha=k2)

# ---------------- canh 4: Dap an ----------------
def s_dapan(img, d, t, sc):
    k0 = appear(t, 0.3, 0.4)
    pill(d, W / 2, 310, "ĐÁP ÁN · chưa tới 1 mm", NAVY, k0, size=58)
    card(d, (60, 390, 1020, 640), fill=A((255, 251, 230), k0), outline=A(GLOW, k0), r=26, w=5)
    pulse = 0.6 + 0.4 * math.sin(t * 4)
    d.ellipse([100, 465, 220, 585], fill=A(GLOW, 0.5 * pulse * k0))
    d.ellipse([130, 495, 190, 555], fill=A((255, 240, 150), k0), outline=A(NAVY, k0), width=4)
    text(d, (600, 455), "Đèn sáng sau", 60, NAVY, alpha=k0)
    p10(d, 600, 565, "≈ 2·10", "−8", " s", 80, NAVY, k0)
    k1 = appear(t, 2.8, 0.4)
    if k1 > 0:
        card(d, (60, 690, 1020, 1060), fill=A(WHITE, k1), outline=A(MARK, k1), r=26, w=5)
        dot(d, 130, 760, 12, A(MARK, k1)); d.ellipse([106, 736, 154, 784], outline=A(MARK, k1), width=6)
        text(d, (580, 760), "Chấm cam tới đèn:", 60, INK, alpha=k1)
        text(d, (W / 2, 860), "5 m ÷ 0,049 mm/s", 62, INK, alpha=k1)
    k2 = appear(t, 5.4, 0.4)
    if k2 > 0: text(d, (W / 2, 975), "≈ 28 giờ", 72, DORANGE, alpha=k2)
    k3 = appear(t, 7.7, 0.45)
    if k3 > 0:
        card(d, (60, 1110, 1020, 1290), fill=A((236, 253, 243), k3), outline=A(GREEN, k3), w=6)
        text(d, (W / 2, 1200), "Tín hiệu nhanh, electron trôi chậm.", 56, DGREEN, alpha=k3)

# ---------------- canh 5: Bay ----------------
def wire_row(d, y, full, t, a=1.0):
    d.line([(150, y), (880, y)], fill=A(NAVY, a), width=40)
    d.line([(150, y), (880, y)], fill=A(CU, a), width=28)
    dot(d, 130, y, 22, A(NAVY, a))                                            # cong tac (trai)
    d.ellipse([890, y - 40, 970, y + 40], fill=A((255, 240, 150) if full or (t % 2.0) > 1.6 else WHITE, a), outline=A(NAVY, a), width=5)
    if full:
        g = 0.5 + 0.5 * math.sin(t * 5)
        d.ellipse([930 - 60 - 50 * g, y - 60 - 50 * g, 930 + 60 + 50 * g, y + 60 + 50 * g], fill=A(GLOW, (0.25 + 0.45 * g) * a))
        d.ellipse([890, y - 40, 970, y + 40], fill=A((255, 240, 150), a), outline=A(NAVY, a), width=5)
        for i in range(18):
            x = 170 + ((i * 40 + 6 * t) % 700)
            dot(d, x, y, 9, A(CE, a))
    else:
        x = 170 + 700 * ((t % 2.0) / 1.6) if (t % 2.0) < 1.6 else 870
        dot(d, x, y, 11, A(MARK, a))

def s_bay(img, d, t, sc):
    k0 = appear(t, 0.3, 0.4)
    wire_row(d, 470, False, t, k0)
    s = "✗ Electron phóng từ công tắc tới đèn"
    text(d, (W / 2, 580), s, 56, DRED, alpha=k0)
    ks = appear(t, 2.4, 0.5)
    if ks > 0:
        lw = tw(d, s, F(56))
        d.line([(W / 2 - lw / 2, 582), (W / 2 - lw / 2 + lw * ks, 582)], fill=(140, 15, 15), width=7)
    k1 = appear(t, 3.0, 0.4)
    if k1 > 0:
        wire_row(d, 820, True, t, k1)
        text(d, (W / 2, 930), "✓ Dây đầy electron, cùng trôi chậm", 56, DGREEN, alpha=k1)

# ---------------- canh 6: Chot + THU NGHI (= cau_chot khung web) ----------------
def s_end(img, d, t, sc):
    k1 = appear(t, 0.3, 0.45)
    card(d, (40, 300, 1040, 1400), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pill(d, W / 2, 380, "THỬ NGHĨ", ORANGE, k1)
    text(d, (W / 2, 520), "Dây đồng 4 mm², dòng 16 A.", 58, INK, alpha=k1)
    text(d, (W / 2, 620), "Vẫn 5 m tới đèn.", 58, INK, alpha=k1)
    text(d, (W / 2, 770), "Chấm cam tới đèn", 60, DORANGE, alpha=k1)
    text(d, (W / 2, 860), "sau bao lâu?", 60, DORANGE, alpha=k1)
    p = clamp((t - 0.9) / (sc["T"] - 0.1 - 0.9))
    card(d, (120, 1040, 960, 1160), fill=A(WHITE, k1), outline=A(GRAY, k1), r=24, w=4)
    if p < 1: card(d, (120, 1040, 120 + 840 * (1 - p), 1160), fill=A(DORANGE, k1), r=24)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, r, z, da, b, e = sc["hook"], sc["run"], sc["zoom"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (r["t0"] + C0, "tap"), (r["t0"] + 1.5, "ding"),
            (z["t0"] + Z_F0, "tick"), (da["t0"] + 0.3, "ding"), (b["t0"] + 0.3, "buzz"), (e["t0"] + 0.3, "open")]

CLIP = dict(id="tn-l11-cuong-do-dong-dien-03", header="VẬT LÍ 11 · MÔ PHỎNG", footer="Cường độ dòng điện · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Bật công tắc", draw=s_hook, tail=0.3, caps=[
   ("Chấm cam: một electron.", 3.0),
   ("Dừng lại, tự đoán.", 5.4)]),
 dict(key="run", title="Đóng mạch", draw=s_run, tail=0.3, caps=[
   ("Điện trường lan cực nhanh.", 3.0),
   ("Mọi electron cùng bắt đầu trôi.", 3.4)]),
 dict(key="zoom", title="Phóng to 1 mm dây", draw=s_zoom, tail=0.3, caps=[
   ("Đo bằng thước milimét.", 3.0),
   ("Tua nhanh tới 20 giây.", 3.6)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("So hai thời gian.", 3.0),
   ("Đèn sáng nhờ electron ở dây tóc.", 7.0)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Hình dung sai hay gặp.", 3.0),
   ("Electron ở đèn đã có sẵn.", 4.5)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.1, caps=[
   ("Dừng lại, tự tính.", 7.0)]),
])
