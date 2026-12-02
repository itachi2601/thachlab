# Clip: dongluong3 - tn-l10-dongluong-03 (bai 73): bong nuoc roi xuong san va xuong goi (nhom B vi_du, 2/12/2026).
# So lieu: kho dongluong-03 - dp = 0,45 kg.m/s (co_dinh); so_lieu_mau: dt 0,01 s -> F_tb 45 N, F_max 70,7 N ;
#   dt 0,04 s -> F_tb 11,25 N, F_max 17,7 N (kho) ; clip v3 dung 0,03 s -> 15 N, F_max 23,6 N (tu suy) ; mo_hinh F(t) = F_max.sin(pi.t/dt) (chi de ve minh hoa).
#   Bong nuoc: m, v khong ghi so trong clip (ca tu suy ghi_chu: 0,15 kg cham 3 m/s -> dp = 0,45).
# KHONG trung bai 73: Bay 3 (bang dp/dt/F khong so), Cau 5 (gap goi -> A), Bai toan mau (bong 0,45 kg, 180 N), Cau 6 (o to).
# Du doan v3 (K10: khong nut A-D): san 0,01 s -> 45 N; goi 0,03 s -> F_tb goi = 0,45/0,03 = 15 N (nhieu: 45, 5, 135 N).
#   v3 3/12: doi 0,04 -> 0,03 s (tu tinh, khong trung so bai 73: khong co 0,03 s / 15 N / 30 N).
# Bay v2 (2/12, khong trung Bay 3/Cau 5 bai 73): "net dut (luc TB) la luc lon nhat?" -> dinh xung goi F_max 23,6 N
#   lon hon luc TB 15 N (v3). San bep, KHONG vo/ban giot (gia thiet dung han, dp nhu nhau). Truc t ghi bang s.
# Chot (cau_chot khung web, tu suy): tha cao hon, toc do cham goi gap doi, va cham van 0,03 s -> dp = 0,90 -> F_tb = 30 N.
#   Hop chot khong cong thuc, khong so luc.
from engine import *

DP = 0.45
DT1, DT2 = 0.01, 0.03
def ftb(dt, dp=DP): return dp / dt
def fmax(dt, dp=DP): return math.pi * dp / (2 * dt)

def _kiem_so():
    import json
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l10-dongluong-03.json")))
    assert [p for p in k["tham_so"] if p["ky_hieu"] == "dp"][0]["gia_tri"] == DP
    for dt, f1, f2 in k["so_lieu_mau"]["hang"]:
        assert abs(ftb(dt) - f1) < 0.01 and abs(fmax(dt) - f2) < 0.06
    assert abs(ftb(DT2) - 15) < 1e-9 and abs(ftb(DT2, 2 * DP) - 30) < 1e-9   # du doan 15 N, cau chot 30 N (tu suy)
_kiem_so()

DRED = (185, 28, 28); DBLUE = (29, 78, 216); DGREEN = (21, 128, 61); EMPTY = (148, 140, 128)
WATER = (96, 165, 250); CONC = (168, 162, 158); PILLOW = (254, 243, 199); PILLOW_D = (202, 138, 4)
C1, C2 = DRED, DBLUE          # san, goi

def vn(x, nd=2): return (f"{x:.{nd}f}".rstrip("0").rstrip(",.") if nd else f"{x:.0f}").replace(".", ",")

# ---------------- canh vat: san, goi, bong nuoc ----------------
def balloon(d, x, y, sq=0.0, alpha=1.0, burst=False):
    """y = day bong; sq 0..1 = muc bep."""
    if burst:
        d.ellipse([x - 95, y - 22, x + 95, y + 4], fill=A(WATER, alpha))
        for dx, dy, r in ((-120, -40, 12), (118, -52, 10), (-70, -78, 9), (80, -86, 8), (0, -100, 10)):
            dot(d, x + dx, y + dy, r, A(WATER, alpha))
        return
    rx, ry = 58 * (1 + 0.5 * sq), 66 * (1 - 0.45 * sq)
    d.ellipse([x - rx, y - 2 * ry, x + rx, y], fill=A(WATER, alpha), outline=A(DBLUE, alpha), width=4)
    d.polygon([(x - 10, y - 2 * ry - 14), (x + 10, y - 2 * ry - 14), (x, y - 2 * ry + 2)], fill=A(DBLUE, alpha))

def floor_slab(d, x0, x1, y, alpha=1.0):
    d.rectangle([x0, y, x1, y + 60], fill=A(CONC, alpha), outline=A(MUTED, alpha), width=3)
    for xx in range(int(x0) + 20, int(x1) - 10, 46): d.line([(xx, y + 16), (xx + 18, y + 40)], fill=A(MUTED, alpha), width=3)

def pillow(d, x0, x1, y, sink=0.0, alpha=1.0):
    """y = mat goi khi chua lun; sink px lun o giua."""
    cx = (x0 + x1) / 2
    d.rounded_rectangle([x0, y, x1, y + 90], radius=40, fill=A(PILLOW, alpha), outline=A(PILLOW_D, alpha), width=4)
    if sink > 1:
        d.ellipse([cx - 90, y - 8, cx + 90, y + sink * 2], fill=A((253, 230, 138), alpha))

def drop_pair(d, t, top=300, base=640, period=2.6, alpha=1.0, xs=(285, 795)):
    """hai bong cung tha, lap lai: san (trai) bep vo ngay, goi (phai) lun cham."""
    ph = (t % period) / period * 2.6
    tf = 0.8
    for i, x in enumerate(xs):
        if i == 0: floor_slab(d, x - 220, x + 220, base, alpha)
        else: pillow(d, x - 220, x + 220, base - 40, 0, alpha)
        surf = base if i == 0 else base - 40
        if ph < tf:
            yb = top + (surf - top) * (ph / tf) ** 2
            if i == 1: pillow(d, x - 220, x + 220, base - 40, 0, alpha)
            balloon(d, x, yb, 0, alpha)
        elif i == 0:
            balloon(d, x, surf, 0.9 * clamp((ph - tf) / 0.12), alpha)   # bep nhanh, nam yen (khong vo)
        else:
            k = clamp((ph - tf) / 0.9); sink = 46 * math.sin(math.pi / 2 * k)
            pillow(d, x - 220, x + 220, base - 40, sink, alpha)
            balloon(d, x, surf + sink * 0.9, 0.25 * k, alpha)

# ---------------- do thi F-t ----------------
GX0, GKX, GY0, GKY = 190, 17.0, 1190, 7.0       # t (ms) -> x ; F (N) -> y
T0 = 3.0                                          # ms bat dau va cham
def gx(tms): return GX0 + tms * GKX
def gy(f): return GY0 - f * GKY

def axes(d, y_top=600, alpha=1.0):
    card(d, (40, y_top, 1040, 1300), fill=A(WHITE, alpha), outline=A(LIGHT, alpha), w=3)
    arrow(d, (GX0, GY0), (gx(48), GY0), A(NAVY, alpha), w=5, head=18)
    arrow(d, (GX0, GY0), (GX0, gy(82)), A(NAVY, alpha), w=5, head=18)
    for f in (20, 40, 60):
        d.line([(GX0 - 12, gy(f)), (GX0, gy(f))], fill=A(NAVY, alpha), width=4)
        d.line([(GX0, gy(f)), (gx(46), gy(f))], fill=A((238, 233, 224), alpha), width=2)
        text(d, (GX0 - 22, gy(f)), str(f), 56, INK, anchor="rm", alpha=alpha)
    for tm in (10, 20, 30, 40):
        d.line([(gx(tm + T0), GY0 - 10), (gx(tm + T0), GY0 + 10)], fill=A(NAVY, alpha), width=4)
        if tm in (10, 30): text(d, (gx(tm + T0), GY0 + 48), "0,0" + str(tm // 10), 56, INK, alpha=alpha)
    text(d, (1030, GY0 - 50), "t (s)", 56, INK, anchor="rm", alpha=alpha)
    text(d, (GX0 + 25, gy(82) + 10), "F (N)", 58, INK, anchor="lm", alpha=alpha)

def pulse_pts(dt, dp=DP, upto=1.0, n=40):
    fm = fmax(dt, dp); dms = dt * 1000
    pts = [(gx(T0 + dms * upto * i / n), gy(fm * math.sin(math.pi * upto * i / n))) for i in range(n + 1)]
    return pts

def pulse(d, dt, col, upto=1.0, fill_a=0.0, alpha=1.0, w=8, dp=DP):
    if upto <= 0: return
    pts = pulse_pts(dt, dp, upto)
    if fill_a > 0: d.polygon(pts + [(pts[-1][0], GY0), (pts[0][0], GY0)], fill=A(col, fill_a * 0.28))
    d.line(pts, fill=A(col, alpha), width=w, joint="curve")

def badge(d, y, s, col, a=1.0):
    pw = tw(d, s, F(58)) + 64
    card(d, (W / 2 - pw / 2, y, W / 2 + pw / 2, y + 82), fill=A(col, a), r=40)
    text(d, (W / 2, y + 41), s, 58, WHITE, alpha=a)

def think_bar(d, y, t, t0, t1, col, a=1.0):
    p = clamp((t - t0) / (t1 - t0)); x0, x1 = 120, 960
    card(d, (x0, y, x1, y + 110), fill=A(WHITE, a), outline=A(EMPTY, a), r=44, w=4)
    xe = x0 + (x1 - x0) * (1 - p)
    if xe - x0 > 70: card(d, (x0 + 6, y + 6, xe - 6, y + 104), fill=A(col, a), r=40)

def scene_top(d, t, y0=205, y1=720):
    card(d, (40, y0, 1040, y1), fill=WHITE, outline=LIGHT, w=3)
    drop_pair(d, t, top=y0 + 90, base=y1 - 110)
    text(d, (285, y1 - 30), "sàn", 56, C1); text(d, (795, y1 - 30), "gối", 56, C2)

# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    scene_top(d, t, 205, 760)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 800 + (1 - a) * 30
    card(d, (40, y0, 1040, y0 + 620), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    badge(d, y0 + 22, "DỰ ĐOÁN", PURPLE, a)
    text(d, (W / 2, y0 + 160), "Sàn dừng bóng 0,01 s: 45 N.", 60, INK, alpha=a)
    text(d, (W / 2, y0 + 235), "Gối dừng bóng trong 0,03 s.", 60, INK, alpha=a)
    text(d, (W / 2, y0 + 310), "Lực trung bình của gối?", 60, PURPLE, alpha=a)
    think_bar(d, y0 + 440, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: Tien hanh (ve xung F-t) ----------------
def s_do(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 205, 1040, 580), fill=WHITE, outline=LIGHT, w=3)
    drop_pair(d, t, top=255, base=462, period=2.6)
    text(d, (285, 540), "sàn", 56, C1); text(d, (795, 540), "gối", 56, C2)
    axes(d)
    u1 = clamp((t - 0.6) / 1.2)
    pulse(d, DT1, C1, u1)
    if u1 >= 1: text(d, (gx(T0 + 12), gy(70)), "sàn: 0,01 s", 56, C1, anchor="lm")
    u2 = clamp((t - M[1] - 0.2) / 2.0)
    pulse(d, DT2, C2, u2)
    if u2 >= 1: text(d, (gx(T0 + 24), gy(30)), "gối: 0,03 s", 56, C2, anchor="lm")

# ---------------- canh 3: Dap an ----------------
def s_dapan(img, d, t, sc):
    M = sc["M"]; ka = appear(t, 0.15, 0.4)
    axes(d, 330)
    k1 = appear(t, 0.5, 0.8)
    pulse(d, DT1, C1, 1, fill_a=k1); pulse(d, DT2, C2, 1, fill_a=k1)
    badge(d, 232, "ĐÁP ÁN · 15 N", DGREEN, ka)
    text(d, (W / 2, 400), "Diện tích = Δp", 58, DGREEN, alpha=ka)
    kb = appear(t, M[1] + 0.1, 0.4)
    if kb > 0:
        card(d, (40, 1330, 1040, 1580), fill=A((236, 253, 243), kb), outline=A(DGREEN, kb), w=5)
        text(d, (W / 2, 1395), "Sàn: 0,45 : 0,01 = 45 N", 60, C1, alpha=kb)
        text(d, (W / 2, 1500), "Gối: 0,45 : 0,03 = 15 N", 60, C2, alpha=kb)

# ---------------- canh 4: Rut ra + chua noi duoc ----------------
def s_rutra(img, d, t, sc):
    M = sc["M"]
    off = -395
    card(d, (40, 205, 1040, 905), fill=WHITE, outline=LIGHT, w=3)
    # do thi thu nho: dung lai truc cu nhung dich len
    def Y(f): return gy(f) + off
    arrow(d, (GX0, Y(0)), (gx(48), Y(0)), NAVY, w=5, head=18)
    arrow(d, (GX0, Y(0)), (GX0, Y(82)), NAVY, w=5, head=18)
    k = appear(t, 0.3, 0.6)
    for dt, col in ((DT1, C1), (DT2, C2)):
        pts = [(x, y + off) for x, y in pulse_pts(dt)]
        d.line(pts, fill=col, width=8, joint="curve")
        f = ftb(dt); x0, x1 = gx(T0), gx(T0 + dt * 1000)
        for xx in range(int(x0), int(x1), 26):
            d.line([(xx, Y(f)), (min(xx + 14, x1), Y(f))], fill=A(col, k), width=6)
    text(d, (gx(47), Y(70)), "nét đứt = lực TB", 56, INK, anchor="rm", alpha=k)
    k2 = appear(t, M[1] + 0.1, 0.4)
    if k2 > 0:
        card(d, (40, 935, 1040, 1520), fill=A(WHITE, k2), outline=A(NAVY, k2), w=6)
        text(d, (W / 2, 1000), "Chưa nói được", 62, NAVY, alpha=k2)
        # hai dang xung cung dien tich: nua sin / tam giac lech, net chay qua lai
        ph = 0.5 + 0.5 * math.sin(t * 2.5)
        bx0, by0, bw, bh = 200, 1330, 300, 230
        d.line([(bx0, by0), (bx0 + bw, by0)], fill=A(NAVY, k2), width=4)
        pts = [(bx0 + bw * i / 30, by0 - bh * math.sin(math.pi * i / 30)) for i in range(31)]
        d.line(pts, fill=A(C2, k2), width=7)
        apx = bx0 + bw * (0.15 + 0.5 * ph)
        d.line([(bx0, by0), (apx, by0 - bh * 1.27), (bx0 + bw, by0)], fill=A(PURPLE, k2), width=7)
        text(d, (790, 1230), "Dạng xung thật?", 56, INK, alpha=k2)

# ---------------- canh 5: Bay v2 (luc TB co phai luc lon nhat?) ----------------
def big_pulse(d, x0, y0, t, alpha=1.0):
    """xung goi (0,03 s) ve to: dinh 23,6 N, net dut luc TB 15 N; ty le doc 9 px/N."""
    bw, ky = 600, 9.0
    d.line([(x0, y0), (x0 + bw + 40, y0)], fill=A(NAVY, alpha), width=4)
    d.line([(x0, y0), (x0, y0 - 250)], fill=A(NAVY, alpha), width=4)
    pts = [(x0 + 20 + bw * i / 40, y0 - ky * fmax(DT2) * math.sin(math.pi * i / 40)) for i in range(41)]
    d.line(pts, fill=A(C2, alpha), width=8, joint="curve")
    yt = y0 - ky * ftb(DT2)
    for xx in range(x0 + 20, x0 + 20 + bw, 28): d.line([(xx, yt), (min(xx + 15, x0 + 20 + bw), yt)], fill=A(C2, alpha), width=6)
    return x0 + 20 + bw / 2, y0 - ky * fmax(DT2), yt

def s_bay(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 215, 1040, 760), fill=WHITE, outline=DRED, w=6)
    text(d, (75, 275), "✗ Nét đứt: lực lớn nhất?", 62, DRED, anchor="lm")
    xm, ypk, yt = big_pulse(d, 150, 700, t)
    k = 0.5 + 0.5 * math.sin(t * 5)                           # mui ten nhap nhay vao net dut: hinh khong dung yen
    arrow(d, (930, 380 + 70 * k), (700, yt - 12), DRED, w=10, head=26)
    text(d, (800, yt), "lực TB", 56, C2, anchor="lm")
    d.line([(900, 330), (1000, 420)], fill=DRED, width=8); d.line([(1000, 330), (900, 420)], fill=DRED, width=8)   # dau X nho, khong che do thi
    if t >= M[1] - 0.1:
        card(d, (40, 790, 1040, 1335), fill=WHITE, outline=DGREEN, w=6)
        text(d, (75, 850), "✓ Đỉnh cao hơn lực TB", 62, DGREEN, anchor="lm")
        xm, ypk, yt = big_pulse(d, 150, 1275, t)
        dot(d, xm, ypk, 14, DGREEN)
        text(d, (xm + 40, ypk - 10), "đỉnh", 56, DGREEN, anchor="lm")
        text(d, (800, yt), "lực TB", 56, C2, anchor="lm")
        u = (t * 0.5) % 1.0; xu = 170 + 600 * u               # vach doc chay doc xung: hinh khong dung yen
        fu = 9.0 * fmax(DT2) * math.sin(math.pi * u)
        d.line([(xu, 1275), (xu, 1275 - fu)], fill=PURPLE, width=12); dot(d, xu, 1275 - fu, 16, PURPLE)

# ---------------- canh 6: Chot + THU NGHI ----------------
def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    card(d, (40, 210, 1040, 1585), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    badge(d, 235, "THỬ NGHĨ", ORANGE, k)
    text(d, (W / 2, 390), "Tốc độ chạm gối gấp đôi,", 60, INK, alpha=k)
    text(d, (W / 2, 465), "vẫn dừng trong 0,03 s.", 60, INK, alpha=k)
    ph = (t % 2.4) / 2.4 * 2.4; base = 1010; top = 560; x = 540
    pillow(d, x - 240, x + 240, base, 0, k)
    if ph < 0.7:
        balloon(d, x, top + (base - top) * (ph / 0.7) ** 2, 0, k)
    else:
        kk = clamp((ph - 0.7) / 0.9); sink = 52 * math.sin(math.pi / 2 * kk)
        pillow(d, x - 240, x + 240, base, sink, k); balloon(d, x, base + sink * 0.9, 0.25 * kk, k)
    text(d, (W / 2, 1210), "Lực trung bình của gối?", 60, ORANGE, alpha=k)
    think_bar(d, 1330, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = (sc[k] for k in ("hook", "do", "dapan", "bay", "end"))
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding"),
            (do["t0"] + 0.6, "tap"), (do["t0"] + do["M"][1] + 0.2, "tap"),
            (da["t0"] + 0.15, "ding"), (b["t0"] + 0.4, "buzz"), (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-dongluong-03", header="VẬT LÍ 10 · VÍ DỤ DỰNG HÌNH", footer="Động lượng · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Bóng nước rơi: sàn hay gối", draw=s_hook, tail=0.3, caps=[
   ("Cùng bóng, cùng độ cao.", 3.0),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Đỏ: lực sàn, hẹp và cao.", 3.0),
   ("Xanh: lực gối, thấp và rộng.", 3.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("Cùng dừng hẳn: cùng Δp.", 3.6),
   ("Lâu gấp 3, lực còn 1/3.", 3.6)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.3, caps=[
   ("Kéo dài thời gian, lực nhỏ đi.", 3.8),
   ("Cần cảm biến lực để biết.", 3.8)]),
 dict(key="bay", title="Bẫy: lực trung bình", draw=s_bay, tail=0.3, caps=[
   ("Nét đứt: lực lớn nhất?", 3.8),
   ("Không: đỉnh còn cao hơn.", 3.8)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("Chạm gối nhanh gấp đôi.", 7.0)]),
])
