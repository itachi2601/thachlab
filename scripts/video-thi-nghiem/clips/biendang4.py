# Clip: tn-l10-biendang-04 - Can treo o cho: treo them tui 200 g, kim chi vach 1 kg o dau? (nhom B vi_du, v2 3/12/2026;
# mo phong dung hinh, ngoai le T11 thay da duyet).
# So lieu: kho tn-l10-biendang-04 (l0 = 20 cm, k = 100 N/m, tui 200 g, g = 10): so_lieu_mau 0/1/2 tui -> 20/22/24 cm (kho);
#   5 tui (1 kg) -> 30 cm va 3 tui -> 26 cm (kho hang 3, chi dung o Bay); n max 5 trong kho -> 5 tui tu suy, ghi ghi_chu.
# v2 (gop y cong B NANG): Du doan cu "3 tui: 26/60/66 cm" lap quiz Mo bai (2 tui -> 24 cm) -> doi sang VACH 1 KG tren mat can:
#   vach 0 g o 20 cm, vach 200 g o 22 cm -> vach 1 kg o 28, 32 hay 30 cm? -> 30 cm (5 khoang 2 cm). Nhieu cung co so:
#   28 = dem 4 khoang (1000 - 200 = 800 g), 32 = cong 5 . 2 tu vach 22 cm. Khac clip biendang2 (hoi "them deu/it dan/nhieu dan").
# Bay = hien_tuong_hay_sai[0] voi 3 tui: 3 . 22 = 66 cm (sai) | 20 + 3 . 2 = 26 cm (kho hang 3); khong lap cap so Du doan.
# Chot (tu suy, ghi ghi_chu kho): moc tui cam, lo xo dai 27 cm -> dan 7 cm -> 700 g. So 700 khong hien.
from engine import *

DRED = (185, 28, 28); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); EMPTY = (148, 140, 128)
CASE = (203, 213, 225); CASE_D = (100, 116, 139); FACE = (255, 253, 245); STEEL = (90, 98, 120)
BAG = (45, 160, 150); BAG_D = (15, 110, 100); CAM = (245, 150, 40); CAM_D = (190, 100, 20); PAPER = (250, 250, 245)
L0, DL1, M1 = 20.0, 2.0, 200                    # cm, cm moi tui, g moi tui
LAN = [(0, 20.0), (1, 22.0), (2, 24.0), (5, 30.0)]
CHOT_L = 27.0
def vn(x, nd=0): return f"{x:.{nd}f}".replace(".", ",")
def dai(n): return L0 + n * (M1 / 1000 * 10) / 100.0 * 100        # l = l0 + n.m.g/k (cm), k = 100 N/m
def kl(n): return "1 kg" if n * M1 == 1000 else f"{n * M1} g"

def _kiem_so():
    import json
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l10-biendang-04.json")))
    ts = {p["ky_hieu"]: p for p in k["tham_so"]}
    assert ts["l0"]["gia_tri"] == L0 and ts["k"]["gia_tri"] == 100.0 and ts["n"]["max"] >= 5
    hang = {h[0]: h[2] for h in k["so_lieu_mau"]["hang"]}
    for n, l in LAN: assert abs(dai(n) - l) < 1e-9 and (n not in hang or hang[n] == l)
    assert dai(5) == 30.0 and 5 * M1 == 1000                                    # du doan: vach 1 kg
    assert L0 + 4 * DL1 == 28 and 22 + 5 * DL1 == 32                            # nhieu
    assert hang[3] == 26.0 and 3 * 22 == 66                                     # bay
    m_chot = (CHOT_L - L0) / 100.0 * 100.0 / 10 * 1000
    assert abs(m_chot - 700) < 1e-9                                             # chot
_kiem_so()

# ---------------- can treo: vo trong suot, lo xo, kim, mat can, moc, thanh treo tui ----------------
PXC = 20                     # px moi cm
SX, STOP = 285, 300          # truc lo xo ; dau tren lo xo
CX0, CX1, CY0, CY1 = 170, 450, 262, 960
ROD = 170
def sy(l): return STOP + l * PXC

def spring(d, y0, y1, x=SX, w=70, n=16, alpha=1.0):
    pts = [(x, y0)]
    for i in range(1, 2 * n):
        pts.append((x + (w / 2 if i % 2 else -w / 2), lerp(y0 + 14, y1 - 14, i / (2 * n))))
    pts.append((x, y1)); d.line(pts, fill=A(STEEL, alpha), width=5, joint="curve")

def bag(d, cx, top, col, cold, alpha=1.0, w=78, h=96):
    d.arc([cx - 18, top - 6, cx + 18, top + 30], 180, 360, fill=A(cold, alpha), width=5)
    d.rounded_rectangle([cx - w / 2, top + 12, cx + w / 2, top + 12 + h], radius=22, fill=A(col, alpha), outline=A(cold, alpha), width=3)

def scale(d, l, n_bags, marks=(), alpha=1.0, drop=None, cam=False):
    """l: chieu dai lo xo (cm) ; n_bags tui da treo ; drop=(cac chi so tui, 0..1) tui dang roi vao ; marks: cac l da danh dau."""
    d.ellipse([SX - 30, CY0 - 70, SX + 30, CY0 - 10], outline=A(CASE_D, alpha), width=8)
    card(d, (CX0, CY0, CX1, CY1), fill=A((241, 245, 249), alpha), outline=A(CASE_D, alpha), r=30, w=5)
    d.rectangle([360, sy(17), 430, CY1 - 20], fill=A(FACE, alpha), outline=A(CASE_D, alpha))
    for c in range(18, 32):                                                     # vach cm tren mat can
        y = sy(c)
        if CY0 + 24 < y < CY1 - 24: d.line([(400 if c % 2 else 380, y), (430, y)], fill=A(CASE_D, alpha), width=3)
    for lm in marks:
        y = sy(lm); d.line([(362, y), (430, y)], fill=A(ORANGE, alpha), width=6)
    yb = sy(l)
    d.rectangle([SX - 40, STOP - 10, SX + 40, STOP], fill=A(STEEL, alpha))
    spring(d, STOP, yb, alpha=alpha)
    d.line([(SX, yb), (SX, yb + ROD)], fill=A(STEEL, alpha), width=8)        # thanh keo qua day vo
    d.polygon([(SX + 4, yb - 8), (420, yb - 3), (420, yb + 3), (SX + 4, yb + 8)], fill=A(RED, alpha))
    dot(d, SX, yb, 10, A(RED, alpha))
    hy = yb + ROD
    d.arc([SX - 26, hy - 6, SX + 26, hy + 46], 0, 200, fill=A(STEEL, alpha), width=7)
    hb = hy + 46
    if cam:
        d.line([(SX, hb - 10), (SX, hb + 16)], fill=A(STEEL, alpha), width=5)
        d.ellipse([SX - 80, hb + 10, SX + 80, hb + 150], fill=A(CAM, alpha), outline=A(CAM_D, alpha), width=4)
        return
    d.line([(SX - 220, hb), (SX + 220, hb)], fill=A(STEEL, alpha), width=8)
    xs = [SX + 90 * j for j in (0, -1, 1, -2, 2)]
    for i in range(n_bags): bag(d, xs[i], hb + 6, BAG, BAG_D, alpha)
    if drop is not None:
        ids, u = drop
        for i in ids:
            yy = lerp(hb - 260, hb + 6, ease(u)); xx = lerp(xs[i] + 200, xs[i], ease(u))
            bag(d, xx, yy, BAG, BAG_D, alpha * clamp(u * 3))

def chip(d, box, s, col, a=1.0, size=55):
    card(d, box, fill=A(WHITE, a), outline=A(col, a), r=24, w=4)
    text(d, ((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), s, size, col, alpha=a)

RX0, RX1 = 500, 1040
def chips(d, n, l, a=1.0):
    chip(d, (RX0, 290, RX1, 390), "treo " + kl(n), BAG_D, a)
    chip(d, (RX0, 420, RX1, 520), "dài " + ("?" if l is None else vn(l) + " cm"), RED, a)

def table(d, n, y=560, hl=-1):
    card(d, (RX0, y, RX1, y + 400), fill=WHITE, outline=NAVY, w=4)
    text(d, (640, y + 48), "treo", 55, BAG_D); text(d, (900, y + 48), "dài", 55, RED)
    d.line([(RX0 + 20, y + 90), (RX1 - 20, y + 90)], fill=LIGHT, width=4)
    for i in range(n):
        nn, l = LAN[i]; yy = y + 135 + i * 68
        if i == hl: d.rounded_rectangle([RX0 + 14, yy - 31, RX1 - 14, yy + 31], radius=14, fill=(255, 237, 213))
        text(d, (640, yy), kl(nn), 55, BAG_D); text(d, (900, yy), vn(l) + " cm", 55, RED)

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

DROP, STRETCH, SETTLE = 0.6, 1.0, 0.2
def stretch(l0, l1, u):
    """Lo xo dan tu l0 toi l1, nay nhe roi tat (u: giay tu luc tui cham moc)."""
    if u <= 0: return l0
    e = 1 - math.exp(-u * 5) * math.cos(u * 14)
    return l0 + (l1 - l0) * (e if u < STRETCH else 1.0)

# ---------------- canh 1: Du doan ----------------
H_ADD = 0.6
def s_hook(img, d, t, sc):
    M = sc["M"]; u = t - H_ADD
    if u < DROP: scale(d, L0, 0, marks=[L0], drop=([0], u / DROP) if u > 0 else None); l = L0; n = 0; show = False
    else:
        n = 1; show = u >= DROP + STRETCH + SETTLE; l = stretch(L0, 22.0, u - DROP)
        scale(d, l, 1, marks=[L0, 22.0] if show else [L0])
    chips(d, n, 22.0 if show else (L0 if n == 0 else None))
    k = appear(t, M[1] - 0.2, 0.5)
    if k <= 0: return
    y0 = 1110 + (1 - k) * 30
    card(d, (40, y0, 1040, y0 + 480), fill=A(WHITE, k), outline=A(PURPLE, k), w=6)
    pill(d, W / 2, y0 + 70, "DỰ ĐOÁN", PURPLE, k)
    for j, s1 in enumerate(("Vạch 0 g ở 20 cm, 200 g ở 22 cm.", "Vạch 1 kg nằm ở đâu:", "28 cm, 32 cm hay 30 cm?")):
        text(d, (W / 2, y0 + 165 + j * 75), s1, 58, INK, alpha=k)
    bar_dem(d, y0 + 395, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, k)

# ---------------- canh 2: Tien hanh (bat dau tu 1 tui cua canh truoc) ----------------
TS = [0.8, 3.6]               # them 1 tui (-> 2), them 3 tui cung luc (-> 5 = 1 kg)
def do_state(t):
    """-> (l dang ve, so tui da treo, tui dang roi, so hien?, so hang bang)."""
    k = max([i for i, s in enumerate(TS) if t >= s], default=-1)
    if k < 0: return 22.0, 1, None, True, 2
    u = t - TS[k]; n0, l0 = LAN[k + 1]; n1, l1 = LAN[k + 2]
    if u < DROP: return l0, n0, (list(range(n0, n1)), u / DROP), True, k + 2
    done = u >= DROP + STRETCH + SETTLE
    return stretch(l0, l1, u - DROP), n1, None, done, (k + 3 if done else k + 2)

def s_do(img, d, t, sc):
    l, n, drop, show, rows = do_state(t)
    scale(d, l, n, marks=[LAN[i][1] for i in range(rows)], drop=drop)
    chips(d, n, l if show else None)
    table(d, rows, hl=rows - 1 if show else -1)

def _kiem_dong_bo():
    import copy; clip = copy.deepcopy(CLIP); build(clip)
    sc = [s for s in clip["scenes"] if s["key"] == "do"][0]; t = 0.0; bad = []
    while t < sc["T"]:
        l, n, drop, show, rows = do_state(t)
        if show and drop is None and (n, l) != LAN[rows - 1]: bad.append(round(t, 2))
        t += 0.05
    if TS[-1] + DROP + STRETCH + SETTLE + 0.8 > sc["T"]: bad.append("lan cuoi qua sat cuoi canh")
    return bad

# ---------------- canh 3: Dap an - 20 cm + 5 khoi 2 cm (doc, dung ti le) ----------------
def s_dapan(img, d, t, sc):
    M = sc["M"]; k0 = appear(t, 0.1, 0.4)
    card(d, (40, 380, 1040, 1400), fill=A(PAPER, k0), outline=A(LIGHT, k0), r=18, w=3)
    px = 30; x0, x1, y0 = 250, 330, 420
    d.rounded_rectangle([x0, y0, x1, y0 + L0 * px], radius=10, fill=A(BLUE, k0))
    text(d, (x1 + 30, y0 + L0 * px / 2), "20 cm có sẵn", 55, BLUE, anchor="lm", alpha=k0)
    for i in range(5):
        g = appear(t, 0.5 + i * 0.35, 0.3)
        ya = y0 + L0 * px + i * DL1 * px
        d.rounded_rectangle([x0, ya + 3, x1, ya + DL1 * px - 3], radius=8, fill=A(ORANGE, g))
        text(d, (x1 + 30, ya + DL1 * px / 2), "+2 cm", 55, DORANGE, anchor="lm", alpha=k0)
    k1 = appear(t, M[1], 0.45)
    text(d, (790, 1150), "20 + 5 × 2", 58, NAVY, alpha=k1)
    text(d, (790, 1240), "= 30 cm", 58, NAVY, alpha=k1)
    kd = appear(t, M[2], 0.45)
    pill(d, W / 2, 320, "ĐÁP ÁN · 30 cm", NAVY, kd, size=55)
    card(d, (40, 1430, 1040, 1550), fill=A(WHITE, kd), outline=A(NAVY, kd), r=24, w=4)
    text(d, (W / 2, 1490), "1 kg = 5 túi = 5 khoảng 2 cm", 55, NAVY, alpha=kd)

# ---------------- canh 4: Bay - 1 kg = 5 tui ----------------
def s_bay(img, d, t, sc):
    M = sc["M"]; k0 = appear(t, 0.1, 0.4)
    card(d, (40, 380, 520, 1080), fill=A(WHITE, k0), outline=A(DRED, k0), w=5)
    text(d, (280, 450), "Nhân cả lò xo", 58, DRED, alpha=k0)
    text(d, (280, 570), "3 túi", 55, BAG_D, alpha=k0)
    text(d, (280, 690), "3 × 22 cm", 58, INK, alpha=k0)
    text(d, (280, 790), "= 66 cm", 58, INK, alpha=k0)
    kx = appear(t, M[0] + 2.0, 0.4)
    if kx > 0:
        cx, cy, r = 280, 960, 46
        d.line([(cx - r, cy - r), (cx + r, cy + r)], fill=A(DRED, kx), width=12); d.line([(cx - r, cy + r), (cx + r, cy - r)], fill=A(DRED, kx), width=12)
    k1 = appear(t, M[1], 0.5)
    card(d, (560, 380, 1040, 1080), fill=A(WHITE, k1), outline=A(DGREEN, k1), w=5)
    text(d, (800, 450), "Nhân phần dãn", 58, DGREEN, alpha=k1)
    text(d, (800, 690), "20 + 3 × 2", 58, INK, alpha=k1)
    text(d, (800, 790), "= 26 cm", 58, INK, alpha=k1)
    kv = appear(t, M[1] + 2.2, 0.4)
    if kv > 0:
        cx, cy = 800, 960
        d.line([(cx - 44, cy), (cx - 12, cy + 34), (cx + 48, cy - 40)], fill=A(DGREEN, kv), width=12, joint="curve")
    k3 = appear(t, M[2] - 0.1, 0.4)
    if k3 > 0:
        yk = 1130 + (1 - k3) * 30
        card(d, (40, yk, 1040, yk + 330), fill=A(WHITE, k3), outline=A(NAVY, k3), w=6)
        pill(d, W / 2, yk + 70, "CHƯA NÓI ĐƯỢC", NAVY, k3)
        text(d, (W / 2, yk + 215), "Treo 10 kg thì sao?", 58, INK, alpha=k3)

# ---------------- canh 5: Thu nghi ----------------
def s_end(img, d, t, sc):
    M = sc["M"]; k = appear(t, 0.15, 0.4)
    scale(d, CHOT_L, 0, marks=[l for _, l in LAN], alpha=k, cam=True)
    card(d, (40, 1240, 1040, 1590), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    text(d, (W / 2, 1310), "Túi cam: lò xo dài 27 cm.", 58, INK, alpha=k)
    text(d, (W / 2, 1395), "Túi cam nặng bao nhiêu?", 58, DORANGE, alpha=k)
    kg = appear(t, M[0] + 2.5, 0.5)
    card(d, (RX0, 580, RX1, 780), fill=A((255, 247, 237), kg), r=24)
    text(d, ((RX0 + RX1) / 2, 680), "Một túi: thêm 2 cm", 55, DORANGE, alpha=kg)
    bar_dem(d, 1480, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return ([(h["t0"] + H_ADD + DROP, "tap"), (h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding")]
            + [(do["t0"] + s + DROP, "tap") for s in TS]
            + [(da["t0"] + da["M"][2], "ding"), (b["t0"] + b["M"][0] + 2.0, "buzz"), (e["t0"] + 0.15, "open")])

CLIP = dict(id="tn-l10-biendang-04", header="VẬT LÍ 10 · VÍ DỤ", footer="Biến dạng · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Cân treo ở chợ", draw=s_hook, tail=0.2, caps=[
   ("Lò xo 20 cm; một túi: 22 cm.", 3.4),
   ("Dừng lại, tự đoán.", 5.8)]),
 dict(key="do", title="Treo thêm từng túi", draw=s_do, tail=0.5, caps=[
   ("Thêm túi thứ hai.", 3.0),
   ("Thêm ba túi nữa: đủ 1 kg.", 3.4)]),
 dict(key="dapan", title="Vạch 1 kg", draw=s_dapan, tail=0.4, caps=[
   ("1 kg là 5 túi.", 2.8),
   ("20 cm cộng 5 lần 2 cm.", 2.8),
   ("Đáp án: 30 cm.", 2.6)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Nhân cả 22 cm?", 3.2),
   ("Chỉ phần dãn gấp ba.", 3.4),
   ("Còn bỏ ngỏ.", 4.0)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("Dừng lại, tự trả lời.", 7.0)]),
])

if __name__ == "__main__" and "--kiem-dong-bo" in __import__("sys").argv:
    print("lệch:", _kiem_dong_bo() or "không")
