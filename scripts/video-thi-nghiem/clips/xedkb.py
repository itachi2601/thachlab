# Clip: xedkb - xe dieu khien chay NUA VONG TRON (nhom B vi_du, 2/12/2026), tach tu xedk (gop 3 y > 50 s):
#   tn-l10-tdvt-02 (bai 50, toc do trung binh vs do lon van toc trung binh) -> CLIP.id
# v2 (2/12): doi Du doan/chot de khong thanh "nhan 1,5" tu hop bai 50 (R = 20, t = 4).
# So lieu (tu suy tu mo_hinh kho tdvt-02, trong mien tham_so R 5-50, t 1-10): R = 30 cm, t = 5 s -> s = 94,25 cm,
#   d = 60 cm, toc do TB 18,85 cm/s, |v_tb| = 12 cm/s. Ca ghi trong so_lieu_mau.ghi_chu.
#   KHONG trung hop bai 50 (R = 20, 62,8 / 40 / 15,7 / 10), Cau 2 (huong van toc tuc thoi tai M: clip KHONG ve mui ten tiep tuyen),
#   Cau 4 (2 vong san, v = 0).
# Du doan (K10: khong nut A-D) v2 - bai toan nguoc: nua vong het 5 s, |v_tb| = 12 cm/s -> R = 30 cm
#   (nhieu: 60 = d, 19 = 60/pi do lay quang duong, 12).
# Bay (hien_tuong_hay_sai 1): "d do doc theo cung" -> hai khung co nhan, khong so.
# Chot v2 (tu suy): xe 2 di gap khuc A -> C -> B (C dinh cung), cung 5 s: s2 = 2.R.sqrt2 = 84,85 cm < 94,25 ->
#   van toc TB bang nhau (12 cm/s), toc do TB xe 1 lon hon (18,85 > 16,97 cm/s). Xe 2 chay rieng, khong chay cung xe 1.
#   Hop chot khong cong thuc, khong so van toc.
from engine import *

R, TT = 30, 5.0
S = math.pi * R; DD = 2 * R

def _kiem_so():
    import json
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l10-tdvt-02.json")))
    assert [30, 4, 94.25, 60, 23.56, 15.0] in k["so_lieu_mau"]["hang"]          # cung R, chi doi t
    assert abs(S - 94.25) < 0.01 and DD == 60 and abs(S / TT - 18.85) < 0.01 and DD / TT == 12
    s2 = 2 * R * math.sqrt(2); assert abs(s2 - 84.85) < 0.01 and s2 / TT < S / TT
_kiem_so()

DGREEN = (21, 128, 61); DORANGE = (194, 65, 12); DRED = (185, 28, 28); DBLUE = (29, 78, 216); EMPTY = (148, 140, 128)
FLOOR = (245, 240, 230)

CX, CY, RP = 540, 860, 330          # tam, ban kinh (px) cua nua vong
def P(th, cx=CX, cy=CY, rp=RP): return (cx + rp * math.cos(th), cy - rp * math.sin(th))
def th_of(p): return math.pi * (1 - clamp(p))      # p = 0 o A (trai), p = 1 o B (phai), qua dinh

def arc_pts(p0, p1, cx=CX, cy=CY, rp=RP, n=60):
    return [P(th_of(p0 + (p1 - p0) * i / n), cx, cy, rp) for i in range(n + 1)]

def guide(d, cx=CX, cy=CY, rp=RP, alpha=1.0):
    pts = arc_pts(0, 1, cx, cy, rp, 48)
    for i in range(0, 48, 2): d.line([pts[i], pts[i + 1]], fill=A(EMPTY, alpha), width=5)

def tcar(d, p, cx=CX, cy=CY, rp=RP, col=ORANGE, s=1.0, alpha=1.0, straight=None):
    """xe nhin tu tren; straight=(xa, xb, y) thi xe chay tren doan thang."""
    if straight:
        xa, xb, y = straight; c = (xa + (xb - xa) * p, y); h = (1.0, 0.0)
    else:
        th = th_of(p); c = P(th, cx, cy, rp); h = (math.sin(th), math.cos(th))
    n = (-h[1], h[0]); L, Wd = 46 * s, 28 * s
    q = lambda a, b: (c[0] + h[0] * a + n[0] * b, c[1] + h[1] * a + n[1] * b)
    d.polygon([q(L, Wd), q(L, -Wd), q(-L, -Wd), q(-L, Wd)], fill=A(col, alpha), outline=A(NAVY, alpha))
    d.line([q(L, Wd), q(L, -Wd), q(-L, -Wd), q(-L, Wd), q(L, Wd)], fill=A(NAVY, alpha), width=4)
    d.polygon([q(L * 0.75, Wd * 0.7), q(L * 0.75, -Wd * 0.7), q(L * 0.2, -Wd * 0.7), q(L * 0.2, Wd * 0.7)], fill=A(WHITE, alpha))

def ab_labels(d, cx=CX, cy=CY, rp=RP, size=60, alpha=1.0):
    text(d, (cx - rp, cy + 92), "A", size, NAVY, alpha=alpha); text(d, (cx + rp, cy + 92), "B", size, NAVY, alpha=alpha)
    dot(d, cx - rp, cy, 11, NAVY); dot(d, cx + rp, cy, 11, NAVY)

def trail(d, p, cx=CX, cy=CY, rp=RP, w=10, alpha=1.0):
    if p > 0.005: d.line(arc_pts(0, p, cx, cy, rp), fill=A(DORANGE, alpha), width=w, joint="curve")

def d_arrow(d, p, cx=CX, cy=CY, rp=RP, w=10, alpha=1.0):
    if p < 0.03: return
    arrow(d, (cx - rp, cy), P(th_of(p), cx, cy, rp), A(DGREEN, alpha), w=w, head=26)

def floor_card(d, y0=205, y1=995):
    card(d, (40, y0, 1040, y1), fill=FLOOR, outline=LIGHT, w=3)

def clock(d, tt):
    card(d, (760, 222, 1020, 300), fill=NAVY, r=18)
    text(d, (890, 261), f"t = {int(tt)} s", 56, YELLOW)

def badge(d, y, s, col, a=1.0):
    pw = tw(d, s, F(58)) + 64
    card(d, (W / 2 - pw / 2, y, W / 2 + pw / 2, y + 82), fill=A(col, a), r=40)
    text(d, (W / 2, y + 41), s, 58, WHITE, alpha=a)

def think_bar(d, y, t, t0, t1, col, a=1.0):
    p = clamp((t - t0) / (t1 - t0)); x0, x1 = 120, 960
    card(d, (x0, y, x1, y + 110), fill=A(WHITE, a), outline=A(EMPTY, a), r=44, w=4)
    xe = x0 + (x1 - x0) * (1 - p)
    if xe - x0 > 70: card(d, (x0 + 6, y + 6, xe - 6, y + 104), fill=A(col, a), r=40)

# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    floor_card(d, 205, 1000)
    guide(d); ab_labels(d)
    d.line([(CX, CY), P(math.radians(35))], fill=NAVY, width=5)
    dot(d, CX, CY, 9, NAVY)
    text(d, (650, 715), "R", 62, NAVY, anchor="rm")
    tcar(d, 0.0)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1020 + (1 - a) * 30
    card(d, (40, y0, 1040, y0 + 545), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    badge(d, y0 + 22, "DỰ ĐOÁN", PURPLE, a)
    text(d, (W / 2, y0 + 160), "Nửa vòng A → B hết 5 s;", 60, INK, alpha=a)
    text(d, (W / 2, y0 + 235), "độ lớn vận tốc TB 12 cm/s.", 60, INK, alpha=a)
    text(d, (W / 2, y0 + 310), "Bán kính R?", 60, PURPLE, alpha=a)
    think_bar(d, y0 + 400, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: Tien hanh (thoi gian that, chay deu) ----------------
RUN0 = 0.4
def run_p(t): return clamp((t - RUN0) / TT)
def s_do(img, d, t, sc):
    p = run_p(t)
    floor_card(d); guide(d); ab_labels(d)
    trail(d, p); d_arrow(d, p); tcar(d, p)
    clock(d, p * TT)
    done = p >= 1
    card(d, (40, 1030, 530, 1140), fill=(255, 241, 230), outline=DORANGE, r=26, w=4)
    card(d, (550, 1030, 1040, 1140), fill=(236, 253, 243), outline=DGREEN, r=26, w=4)
    text(d, (285, 1085), "s ≈ 94 cm" if done else "s = …", 60, DORANGE)
    text(d, (795, 1085), "d = 60 cm" if done else "d = …", 60, DGREEN)

# ---------------- canh 3: Dap an ----------------
def s_dapan(img, d, t, sc):
    M = sc["M"]; ka = appear(t, 0.15, 0.4)
    floor_card(d, 205, 900)
    cy = 780; guide(d, CX, cy); trail(d, 1, CX, cy); d_arrow(d, 1, CX, cy); ab_labels(d, CX, cy)
    tcar(d, ((t * 0.5) % 1.0), CX, cy)                      # xe chay lai tren cung: hinh khong dung yen
    badge(d, 232, "ĐÁP ÁN · R = 30 cm", DGREEN, ka)
    card(d, (40, 930, 1040, 1150), fill=A((236, 253, 243), ka), outline=A(DGREEN, ka), w=5)
    text(d, (W / 2, 990), "d = 12 × 5 = 60 cm", 62, DGREEN, alpha=ka)
    text(d, (W / 2, 1080), "d = AB = 2R → R = 30 cm", 62, DGREEN, alpha=ka)
    kb = appear(t, M[1] + 0.1, 0.4)
    if kb > 0:
        card(d, (40, 1180, 1040, 1400), fill=A((255, 241, 230), kb), outline=A(DORANGE, kb), w=5)
        text(d, (W / 2, 1240), "Tốc độ TB", 58, DORANGE, alpha=kb)
        text(d, (W / 2, 1330), "s : t ≈ 94 : 5 ≈ 18,8 cm/s", 62, DORANGE, alpha=kb)

# ---------------- canh 4: Rut ra + chua noi duoc ----------------
def strobe(d, cx, cy, rp, ps, alpha):
    guide(d, cx, cy, rp, alpha)
    for p in ps: dot(d, *P(th_of(p), cx, cy, rp), 13, A(DORANGE, alpha))
    text(d, (cx - rp, cy + 48), "A", 56, NAVY, alpha=alpha); text(d, (cx + rp, cy + 48), "B", 56, NAVY, alpha=alpha)

def s_rutra(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 205, 1040, 700), fill=WHITE, outline=LIGHT, w=3)
    cx, cy, rp = 540, 560, 250
    k0 = appear(t, 0.15, 0.6)
    trail(d, clamp(k0 * 1.0), cx, cy, rp)
    k1 = appear(t, 0.9, 0.5)
    if k1 > 0:
        d_arrow(d, 1, cx, cy, rp, alpha=k1)
        text(d, (cx, cy - rp - 40), "s", 62, DORANGE, alpha=k0)
        text(d, (cx, cy + 50), "d", 62, DGREEN, alpha=k1)
        text(d, (150, 300), "s > d", 62, INK, anchor="lm", alpha=k1)
    k2 = appear(t, M[1] + 0.1, 0.4)
    if k2 > 0:
        card(d, (40, 730, 1040, 1400), fill=A(WHITE, k2), outline=A(NAVY, k2), w=6)
        text(d, (W / 2, 795), "Chưa nói được", 62, NAVY, alpha=k2)
        ph = (t * 0.5) % 1.0                                  # cham choi lan luot: hinh khong dung yen
        strobe(d, 270, 1060, 160, [i / 4 for i in range(5)], k2)
        strobe(d, 810, 1060, 160, [0, 0.08, 0.2, 0.45, 1.0], k2)
        text(d, (270, 1175), "đều", 56, DORANGE, alpha=k2); text(d, (810, 1175), "nhanh dần", 56, DORANGE, alpha=k2)
        for cx2, ps in ((270, [i / 4 for i in range(5)]), (810, [0, 0.08, 0.2, 0.45, 1.0])):
            i = int(ph * 5) % 5
            qx, qy = P(th_of(ps[i]), cx2, 1060, 160)
            d.ellipse([qx - 24, qy - 24, qx + 24, qy + 24], outline=A(PURPLE, k2), width=6)
        text(d, (W / 2, 1290), "Đều hay không: chưa biết.", 58, NAVY, alpha=k2)

# ---------------- canh 5: Bay (d do doc cung) ----------------
def s_bay(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 215, 1040, 760), fill=WHITE, outline=DRED, w=6)
    text(d, (75, 275), "✗ d đo dọc theo cung", 62, DRED, anchor="lm")
    cx, cy, rp = 540, 690, 260
    guide(d, cx, cy, rp)
    k = (t * 0.4) % 1.0                                       # thuoc day chay doc cung
    trail(d, k, cx, cy, rp, w=14)
    dot(d, cx - rp, cy, 11, NAVY); dot(d, cx + rp, cy, 11, NAVY)
    text(d, (cx - rp - 50, cy - 10), "A", 56, NAVY); text(d, (cx + rp + 50, cy - 10), "B", 56, NAVY)
    d.line([(180, 360), (900, 740)], fill=DRED, width=8); d.line([(900, 360), (180, 740)], fill=DRED, width=8)
    if t >= M[1] - 0.1:
        card(d, (40, 790, 1040, 1335), fill=WHITE, outline=DGREEN, w=6)
        text(d, (75, 850), "✓ d: đoạn thẳng nối A, B", 62, DGREEN, anchor="lm")
        cy2 = 1265
        guide(d, cx, cy2, rp)
        kk = clamp((t - M[1]) / 1.2)
        arrow(d, (cx - rp, cy2), (cx - rp + 2 * rp * max(kk, 0.05), cy2), DGREEN, w=12, head=28)
        text(d, (cx - rp, cy2 + 40), "A", 56, NAVY); text(d, (cx + rp, cy2 + 40), "B", 56, NAVY)

# ---------------- canh 6: Chot + THU NGHI (= cau_chot khung web) ----------------
def zcar(d, p, pts, col, s=0.8, alpha=1.0):
    """xe tren duong gap khuc pts (2 doan bang nhau)."""
    seg = 0 if p < 0.5 else 1; q = (p - 0.5 * seg) * 2
    (x0, y0), (x1, y1) = pts[seg], pts[seg + 1]
    c = (x0 + (x1 - x0) * q, y0 + (y1 - y0) * q); L0 = math.hypot(x1 - x0, y1 - y0)
    h = ((x1 - x0) / L0, (y1 - y0) / L0); n = (-h[1], h[0]); L, Wd = 46 * s, 28 * s
    Q = lambda a, b: (c[0] + h[0] * a + n[0] * b, c[1] + h[1] * a + n[1] * b)
    d.polygon([Q(L, Wd), Q(L, -Wd), Q(-L, -Wd), Q(-L, Wd)], fill=A(col, alpha))
    d.line([Q(L, Wd), Q(L, -Wd), Q(-L, -Wd), Q(-L, Wd), Q(L, Wd)], fill=A(NAVY, alpha), width=4)

def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    card(d, (40, 210, 1040, 1585), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    badge(d, 235, "THỬ NGHĨ", ORANGE, k)
    text(d, (W / 2, 390), "Xe 2 đi A → C → B,", 60, INK, alpha=k)
    text(d, (W / 2, 465), "cũng hết 5 s.", 60, INK, alpha=k)
    cx, cy, rp = 540, 960, 330
    guide(d, cx, cy, rp, k)
    pts = [(cx - rp, cy), (cx, cy - rp), (cx + rp, cy)]
    d.line(pts, fill=A(DBLUE, k), width=6)
    ab_labels(d, cx, cy, rp, alpha=k)
    dot(d, cx, cy - rp, 11, NAVY); text(d, (cx, cy - rp - 50), "C", 60, NAVY, alpha=k)
    p = ((t * 1.0) % 5.0) / 5.0                               # chi xe 2 chay, lap lai: hinh khong dung yen
    zcar(d, p, pts, DBLUE, 0.8, k)
    text(d, (cx - rp * 0.707 - 70, cy - rp * 0.707 - 40), "cung", 56, MUTED, alpha=k)     # v3: nhan duong xe 1
    text(d, (cx, cy - 110), "AC + CB", 56, DBLUE, alpha=k)                                   # v3: nhan duong xe 2
    text(d, (W / 2, 1150), "So với xe 1:", 58, INK, alpha=k)
    text(d, (W / 2, 1230), "vận tốc TB? tốc độ TB?", 60, ORANGE, alpha=k)
    think_bar(d, 1340, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = (sc[k] for k in ("hook", "do", "dapan", "bay", "end"))
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding"),
            (do["t0"] + RUN0, "tap"), (do["t0"] + RUN0 + TT, "tap"),
            (da["t0"] + 0.15, "ding"), (b["t0"] + 0.4, "buzz"), (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-tdvt-02", header="VẬT LÍ 10 · VÍ DỤ DỰNG HÌNH", footer="Tốc độ và vận tốc · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Xe chạy nửa vòng tròn", draw=s_hook, tail=0.3, caps=[
   ("Xe chạy từ A, nửa vòng tới B.", 3.0),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Vệt cam: đường xe đã chạy.", 3.0),
   ("Mũi tên xanh: từ A tới xe.", 3.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("Vận tốc nhân thời gian ra d = AB.", 3.9),
   ("Tốc độ: lấy quãng đường chia t.", 3.9)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.3, caps=[
   ("Đường cong: quãng đường dài hơn d.", 3.4),
   ("Chạy đều hay không, chưa biết.", 3.4)]),
 dict(key="bay", title="Bẫy: đo d thế nào", draw=s_bay, tail=0.3, caps=[
   ("Đo d dọc theo cung?", 3.4),
   ("Không: d là đoạn thẳng A tới B.", 3.4)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("C là điểm cao nhất của cung.", 7.2)]),
])
