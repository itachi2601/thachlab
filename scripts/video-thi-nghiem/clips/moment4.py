# Clip: tn-l10-moment-luc-04 - Thanh go dong chat can bang tren gia do nhon, doi diem do (nhom B vi_du, 2/12/2026;
# mo phong dung hinh, ngoai le T11 thay da duyet).
# So lieu: kho tn-l10-moment-luc-04 (thanh 1,2 m, 40 N; mo_hinh P1 = P(L/2 - x)/x, N = P1 + P):
#   OA 0,3 m -> tui 40 N (so_lieu_mau hang 2). OA 0,6 m -> 0 N va 0,5 m -> 8 N: tu suy tu mo_hinh (ghi_chu kho).
#   KHONG chieu OA 0,4 m / 20 N / 60 N (dap so Bai toan mau ngay duoi clip) va 0,24 m / 60 N (Thu suc), khong hien luc N nao.
# Du doan (K10, khong nut): doi gia ve OA = 0,3 m -> tui gao phai nhe hon / bang / nang hon thanh 40 N? -> bang (OA = OG).
# Bay = hien_tuong_hay_sai[0] (quen trong luong thanh): o 0,5 m chi co tui 8 N mot ben -> "thanh lat ve A?" nhung thanh nam ngang;
#   tinh ca thanh: 8 N . 0,5 m = 40 N . 0,1 m.
# Chot v2 (gop y cong B: kho hon mot buoc): doi gia con OA = 0,2 m, do gao cho ngang -> tui = 40.0,4/0,2 = 80 N (quy tac moment)
#   roi N = 80 + 40 = 120 N (tong luc, hien_tuong_hay_sai[1]). Tu suy tu mo_hinh, ghi ghi_chu kho. So 80, 120 khong hien.
from engine import *

DRED = (185, 28, 28); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); EMPTY = (148, 140, 128)
WOOD = (214, 160, 98); WOOD_D = (150, 102, 52); SACK = (236, 214, 170); SACK_D = (160, 128, 80); PAPER = (250, 250, 245)
STEEL = (120, 128, 150); TABLE = (170, 150, 130)
L, PT = 1.2, 40.0
LAN = [(0.6, 0.0), (0.5, 8.0), (0.3, 40.0)]          # (OA, tui gao can treo)
DD = 0.3
CHOT_X = 0.2
def vn(x, nd=1): return f"{x:.{nd}f}".replace(".", ",")
def need(x): return PT * (L / 2 - x) / x

def _kiem_so():
    import json
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l10-moment-luc-04.json")))
    ts = {p["ky_hieu"]: p for p in k["tham_so"]}
    assert ts["L"]["gia_tri"] == L and ts["P"]["gia_tri"] == PT
    assert all(ts["x"]["min"] <= x <= ts["x"]["max"] for x, _ in LAN)
    hang = {h[0]: (h[1], h[2]) for h in k["so_lieu_mau"]["hang"]}
    assert hang[0.3] == (40.0, 80.0)                                   # du doan + chot
    for x, p1 in LAN: assert abs(need(x) - p1) < 1e-9, (x, p1)
    assert all(x not in (0.4, 0.24) for x, _ in LAN)                   # khong lo bai toan mau / thu suc
    assert abs(need(DD) - PT) < 1e-9                                    # du doan: bang thanh
    assert abs(8 * 0.5 - 40 * (0.6 - 0.5)) < 1e-9                       # bay
    assert ts["x"]["min"] <= CHOT_X and abs(need(CHOT_X) - 80) < 1e-9 and abs(need(CHOT_X) + PT - 120) < 1e-9   # chot N = 120 N
_kiem_so()

# ---------------- thanh go tren gia nhon, tui gao treo o A ----------------
PX = 700                     # px moi met -> thanh 1,2 m = 840 px
AX, PY = 150, 600            # dau A ; y tam thanh
TH = 30                      # be day thanh
TMAX = 6.0                   # goc nghieng toi da (B chuc xuong) khi tui chua du
TY = 860                     # mat ban
def ox(x): return AX + x * PX

def tilt(x, w):
    n = need(x)
    if n < 1e-6: return 0.0
    return TMAX * clamp((n - w) / max(n, 5.0))

def sack(d, top, w, alpha=1.0):
    bw = 60 + 16 * math.sqrt(max(w, 0)); bh = 40 + 20 * math.sqrt(max(w, 0)); x, y = top
    d.line([(x, y), (x, y + 30)], fill=A(NAVY, alpha), width=4)
    d.polygon([(x - 14, y + 30), (x + 14, y + 30), (x + 22, y + 48), (x - 22, y + 48)], fill=A(SACK_D, alpha))
    d.rounded_rectangle([x - bw / 2, y + 44, x + bw / 2, y + 44 + bh], radius=int(min(bw, bh) * 0.32),
                        fill=A(SACK, alpha), outline=A(SACK_D, alpha), width=3)

def rig(d, x, w, alpha=1.0, th=None):
    """Gia o OA = x (m), tui gao w (N); th = goc nghieng (do, B xuong) neu cho truoc."""
    if th is None: th = tilt(x, w)
    o = (ox(x), PY + TH / 2)
    d.rectangle([20, TY, 1060, TY + 30], fill=A(TABLE, alpha))
    d.polygon([o, (o[0] - 70, TY), (o[0] + 70, TY)], fill=A(STEEL, alpha), outline=A(NAVY, alpha))
    c, s = math.cos(math.radians(th)), math.sin(math.radians(th))
    def R(px, py):                 # quay quanh dinh gia o
        dx, dy = px - o[0], py - o[1]; return (o[0] + dx * c - dy * s, o[1] + dx * s + dy * c)
    xa, xb = AX, AX + L * PX
    d.polygon([R(xa, PY - TH / 2), R(xb, PY - TH / 2), R(xb, PY + TH / 2), R(xa, PY + TH / 2)], fill=A(WOOD, alpha), outline=A(WOOD_D, alpha))
    for j in range(1, 12):                                                   # vach 0,1 m
        p, q = R(xa + j * 0.1 * PX, PY - TH / 2), R(xa + j * 0.1 * PX, PY - TH / 2 + (14 if j % 3 else 22))
        d.line([p, q], fill=A(WOOD_D, alpha), width=3)
    g = R(xa + L / 2 * PX, PY); dot(d, g[0], g[1], 9, A(NAVY, alpha))
    pa, pb = R(xa, PY - TH / 2), R(xb, PY - TH / 2)
    text(d, (pa[0], pa[1] - 45), "A", 55, INK, alpha=alpha); text(d, (pb[0], pb[1] - 45), "B", 55, INK, alpha=alpha)
    text(d, (g[0], g[1] - 60), "G", 55, NAVY, alpha=alpha)
    text(d, (o[0] + 100, o[1] + 110), "O", 55, INK, alpha=alpha)
    sack(d, R(xa, PY + TH / 2), w, alpha)

def chip(d, box, s, col, a=1.0, size=55):
    card(d, box, fill=A(WHITE, a), outline=A(col, a), r=24, w=4)
    text(d, ((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), s, size, col, alpha=a)

CY = 935
def chips(d, x, w, a=1.0):
    chip(d, (40, CY, 520, CY + 100), "OA = " + vn(x) + " m", DORANGE, a)
    chip(d, (560, CY, 1040, CY + 100), "túi gạo " + ("?" if w is None else f"{w:g} N"), RED, a)

def table(d, n, y=1075, hl=-1):
    card(d, (40, y, 1040, y + 330), fill=WHITE, outline=NAVY, w=4)
    text(d, (290, y + 48), "OA", 55, DORANGE); text(d, (750, y + 48), "túi gạo", 55, RED)
    d.line([(60, y + 90), (1020, y + 90)], fill=LIGHT, width=4)
    for i in range(n):
        x, w = LAN[i]; yy = y + 132 + i * 66
        if i == hl: d.rounded_rectangle([55, yy - 31, 1025, yy + 31], radius=14, fill=(255, 237, 213))
        text(d, (290, yy), vn(x) + " m", 55, DORANGE); text(d, (750, yy), f"{w:g} N", 55, RED)

def pill(d, cx, cy, s, fill, alpha=1.0, size=58):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(fill, alpha), r=38)
    text(d, (cx, cy), s, size, WHITE, alpha=alpha)

def bar_dem(d, y, t, t0, t1, col, a=1.0):
    """Thanh dem lien (khong chia cham), 70 px, rut tung nac moi giay."""
    x0, x1 = 150, 930; n = max(1, round(t1 - t0)); q = clamp((t - t0) / (t1 - t0)) * n
    p = (math.floor(q) + ease((q - math.floor(q)) / 0.2)) / n
    card(d, (x0, y, x1, y + 70), fill=A(WHITE, a), outline=A(EMPTY, a), r=22, w=4)
    xe = lerp(x1, x0, clamp(p))
    if xe - x0 > 30: card(d, (x0 + 6, y + 6, xe - 6, y + 64), fill=A(col, a), r=18)

# ---------------- canh 1: Du doan ----------------
SLIDE0 = 3.5
def s_hook(img, d, t, sc):
    M = sc["M"]; e = ease((t - SLIDE0) / 1.2); x = lerp(0.6, DD, e)
    rig(d, x, 0)
    chips(d, round(x, 2), None)
    k = appear(t, M[1] - 0.2, 0.5)
    if k <= 0: return
    y0 = 1075 + (1 - k) * 30
    card(d, (40, y0, 1040, y0 + 500), fill=A(WHITE, k), outline=A(PURPLE, k), w=6)
    pill(d, W / 2, y0 + 70, "DỰ ĐOÁN", PURPLE, k)
    for j, s1 in enumerate(("Dời giá tới OA = 0,3 m.", "Túi gạo ở A phải nhẹ hơn,", "bằng hay nặng hơn thanh 40 N?")):
        text(d, (W / 2, y0 + 165 + j * 75), s1, 58, INK, alpha=k)
    bar_dem(d, y0 + 400, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, k)

# ---------------- canh 2: Tien hanh ----------------
TS = [0.4, 3.8, 7.4]          # moi lan: doi gia (MOVE), do gao (FILL) toi khi thanh nam ngang, roi hien so
MOVE, FILL, SETTLE = 1.0, 1.3, 0.3
def do_state(t):
    """-> (OA dang ve, tui dang ve, so hien?, so hang bang)."""
    k = max([i for i, s in enumerate(TS) if t >= s], default=-1)
    if k < 0: return DD, 0.0, False, 0
    s = t - TS[k]; x1, w1 = LAN[k]; x0 = DD if k == 0 else LAN[k - 1][0]
    x = lerp(x0, x1, ease(s / MOVE))
    if w1 == 0: return x, 0.0, s >= MOVE + 1.2, (k + 1 if s >= MOVE + 1.2 else k)
    w = w1 * ease((s - MOVE) / FILL)
    done = s >= MOVE + FILL + SETTLE
    return x, (w1 if done else w), done, (k + 1 if done else k)

def s_do(img, d, t, sc):
    x, w, show, n = do_state(t)
    rig(d, x, w)
    chips(d, round(x, 2), w if show else None)
    table(d, n, hl=n - 1 if show else -1)

def _kiem_dong_bo():
    import copy; clip = copy.deepcopy(CLIP); build(clip)
    sc = [s for s in clip["scenes"] if s["key"] == "do"][0]; t = 0.0; bad = []
    while t < sc["T"]:
        x, w, show, n = do_state(t)
        if show and ((round(x, 2), w) != LAN[n - 1] or tilt(x, w) > 1e-9): bad.append(round(t, 2))
        t += 0.05
    if TS[-1] + MOVE + FILL + SETTLE + 0.8 > sc["T"]: bad.append("lan cuoi qua sat cuoi canh")
    return bad

# ---------------- canh 3: Dap an - hai moment o OA = 0,3 m ----------------
PN = 6                       # px moi N (cung ti le cho tui va thanh)
def bracket(d, x0, x1, y, s, col, a):
    d.line([(x0, y), (x1, y)], fill=A(col, a), width=4)
    for xx in (x0, x1): d.line([(xx, y - 16), (xx, y + 16)], fill=A(col, a), width=4)
    text(d, ((x0 + x1) / 2, y - 50), s, 55, col, alpha=a)

def s_dapan(img, d, t, sc):
    M = sc["M"]; k0 = appear(t, 0.1, 0.4)
    card(d, (40, 380, 1040, 1300), fill=A(PAPER, k0), outline=A(LIGHT, k0), r=18, w=3)
    py = 780; xa, xo, xg, xb = AX, ox(DD), ox(L / 2), ox(L)
    d.polygon([(xo, py + 15), (xo - 50, py + 120), (xo + 50, py + 120)], fill=A(STEEL, k0))
    d.rectangle([xa, py - 15, xb, py + 15], fill=A(WOOD, k0), outline=A(WOOD_D, k0))
    for s1, xx, col in (("A", xa, INK), ("O", xo, INK), ("G", xg, NAVY), ("B", xb, INK)):
        text(d, (xx, 520), s1, 55, col, alpha=k0)
    g = 0.05 + 0.95 * ease((t - 0.4) / 1.2)
    bracket(d, xa, xo, 680, "0,3 m", DORANGE, k0); bracket(d, xo, xg, 680, "0,3 m", DORANGE, k0)
    arrow(d, (xa, py + 15), (xa, py + 15 + g * PT * PN), A(RED, k0), w=10, head=30)
    arrow(d, (xg, py), (xg, py + g * PT * PN), A(BLUE, k0), w=10, head=30)
    text(d, (xa + 30, py + 200), "túi 40 N", 55, RED, anchor="lm", alpha=k0)
    text(d, (xg + 30, py + 200), "thanh 40 N", 55, BLUE, anchor="lm", alpha=k0)
    dot(d, xg, py, 9, NAVY)
    k1 = appear(t, M[1], 0.45)
    card(d, (40, 1110, 1040, 1250), fill=A(WHITE, k1), outline=A(NAVY, k1), r=24, w=4)
    text(d, (W / 2, 1180), "40 N × 0,3 m = 40 N × 0,3 m", 58, NAVY, alpha=k1)
    kd = appear(t, M[2], 0.45)
    pill(d, W / 2, 320, "ĐÁP ÁN · Bằng thanh: 40 N", NAVY, kd, size=55)
    card(d, (40, 1330, 1040, 1450), fill=A(WHITE, kd), outline=A(NAVY, kd), r=24, w=4)
    text(d, (W / 2, 1390), "Hai cánh tay đòn bằng nhau", 58, NAVY, alpha=kd)

# ---------------- canh 4: Bay - quen trong luong thanh (OA = 0,5 m) ----------------
def mini(d, cx, y, th, w_lab, arrows, a):
    """Thanh nho rong 400 px (OA = 0,5 m -> 167 px), quay th do quanh O."""
    s = 400 / L; xa = cx - 200; o = (xa + 0.5 * s, y)
    c, sn = math.cos(math.radians(th)), math.sin(math.radians(th))
    R = lambda px, py: (o[0] + (px - o[0]) * c - (py - o[1]) * sn, o[1] + (px - o[0]) * sn + (py - o[1]) * c)
    d.polygon([(o[0], y + 8), (o[0] - 30, y + 80), (o[0] + 30, y + 80)], fill=A(STEEL, a))
    d.polygon([R(xa, y - 10), R(xa + 400, y - 10), R(xa + 400, y + 8), R(xa, y + 8)], fill=A(WOOD, a), outline=A(WOOD_D, a))
    pa = R(xa, y + 8); arrow(d, pa, (pa[0], pa[1] + 110), A(RED, a), w=7, head=20)
    text(d, (pa[0] + 14, pa[1] + 80), "8 N", 55, RED, anchor="lm", alpha=a)
    if arrows:
        pg = R(xa + 200, y); arrow(d, pg, (pg[0], pg[1] + 150), A(BLUE, a), w=7, head=20)
        text(d, (pg[0] + 14, pg[1] + 110), "40 N", 55, BLUE, anchor="lm", alpha=a)

def s_bay(img, d, t, sc):
    M = sc["M"]; k0 = appear(t, 0.1, 0.4)
    card(d, (40, 380, 520, 1080), fill=A(WHITE, k0), outline=A(DRED, k0), w=5)
    text(d, (280, 450), "Quên thanh", 58, DRED, alpha=k0)
    mini(d, 280, 560, -8 * k0, "", False, k0)
    text(d, (280, 740), "OA = 0,5 m", 55, DORANGE, alpha=k0)
    text(d, (280, 820), "→ lật về A?", 55, INK, alpha=k0)
    text(d, (280, 900), "thực ra: ngang", 55, DRED, alpha=k0)
    kx = appear(t, M[0] + 2.0, 0.4)
    if kx > 0:
        cx, cy, r = 280, 1005, 44
        d.line([(cx - r, cy - r), (cx + r, cy + r)], fill=A(DRED, kx), width=12); d.line([(cx - r, cy + r), (cx + r, cy - r)], fill=A(DRED, kx), width=12)
    k1 = appear(t, M[1], 0.5)
    card(d, (560, 380, 1040, 1080), fill=A(WHITE, k1), outline=A(DGREEN, k1), w=5)
    text(d, (800, 450), "Tính cả thanh", 58, DGREEN, alpha=k1)
    if k1 > 0: mini(d, 800, 560, 0, "", True, k1)
    text(d, (800, 740), "OG = 0,1 m", 55, DORANGE, alpha=k1)
    text(d, (800, 830), "8 N × 0,5 m", 55, INK, alpha=k1)
    text(d, (800, 910), "= 40 N × 0,1 m", 55, INK, alpha=k1)
    kv = appear(t, M[1] + 2.2, 0.4)
    if kv > 0:
        cx, cy = 800, 1010
        d.line([(cx - 44, cy), (cx - 12, cy + 34), (cx + 48, cy - 40)], fill=A(DGREEN, kv), width=12, joint="curve")
    k3 = appear(t, M[2] - 0.1, 0.4)
    if k3 > 0:
        yk = 1130 + (1 - k3) * 30
        card(d, (40, yk, 1040, yk + 330), fill=A(WHITE, k3), outline=A(NAVY, k3), w=6)
        pill(d, W / 2, yk + 70, "CHƯA NÓI ĐƯỢC", NAVY, k3)
        text(d, (W / 2, yk + 215), "Thanh không đồng chất thì sao?", 58, INK, alpha=k3)

# ---------------- canh 5: Thu nghi ----------------
def s_end(img, d, t, sc):
    M = sc["M"]; k = appear(t, 0.15, 0.4)
    rig(d, CHOT_X, 30, alpha=k, th=0)                     # tui ve co vua (khong theo ti le) de khong cham gia
    card(d, (40, 1075, 1040, 1590), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    text(d, (W / 2, 1160), "Giá ở 0,2 m, thanh ngang.", 58, INK, alpha=k)
    text(d, (W / 2, 1250), "Giá đỡ đẩy lên bao nhiêu?", 58, DORANGE, alpha=k)
    kg = appear(t, M[0] + 2.5, 0.5)
    card(d, (90, 1310, 990, 1430), fill=A((255, 247, 237), kg), r=24)
    text(d, (W / 2, 1370), "Vẽ đủ các lực.", 55, DORANGE, alpha=kg)
    bar_dem(d, 1480, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return ([(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding"), (do["t0"] + TS[0] + MOVE + 1.2, "tap")]
            + [(do["t0"] + s + MOVE + FILL + SETTLE, "tap") for s in TS[1:]]
            + [(da["t0"] + da["M"][2], "ding"), (b["t0"] + b["M"][0] + 2.0, "buzz"), (e["t0"] + 0.15, "open")])

CLIP = dict(id="tn-l10-moment-luc-04", header="VẬT LÍ 10 · VÍ DỤ", footer="Moment lực · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Thanh gỗ trên giá nhọn", draw=s_hook, tail=0.2, caps=[
   ("Thanh 40 N, dài 1,2 m, kê ở giữa.", 3.4),
   ("Dừng lại, tự đoán.", 5.8)]),
 dict(key="do", title="Dời giá đỡ, đổ gạo", draw=s_do, tail=0.5, caps=[
   ("Giá ở giữa: không cần túi.", 3.4),
   ("Dời giá còn 0,5 m, đổ gạo.", 3.6),
   ("Dời tiếp còn 0,3 m, đổ gạo.", 3.6)]),
 dict(key="dapan", title="So hai moment", draw=s_dapan, tail=0.4, caps=[
   ("Ở 0,3 m: OA bằng OG.", 2.8),
   ("Hai moment bằng nhau.", 2.8),
   ("Đáp án: bằng thanh, 40 N.", 2.6)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Quên thanh?", 3.2),
   ("Thanh 40 N đặt ở G.", 3.4),
   ("Còn bỏ ngỏ.", 3.9)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("Dừng lại, tự trả lời.", 7.0)]),
])

if __name__ == "__main__" and "--kiem-dong-bo" in __import__("sys").argv:
    print("lệch:", _kiem_dong_bo() or "không")
