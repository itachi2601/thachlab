# Clip: tn-l10-trondeu-04 — giọt nước văng khỏi bánh xe đạp (bài 76), tự dựng 2/12/2026 (nhóm B).
# Số liệu kho content/thi-nghiem/tn-l10-trondeu-04.json: bánh Ø 0,66 m, n = 180 vòng/phút (mặc định) -> v ≈ 6,2 m/s
#   (so_lieu_mau hàng 2). Hình chiếu CHẬM (1 vòng 4 s) — ghi "chiếu chậm" trên màn. Bỏ qua trọng lực (mo_hinh.gia_thiet).
# Bố cục khác trondeu2 (nắp nồi nhìn từ trên) và trondeu3 (đĩa lò vi sóng nhìn từ trên): bánh xe NHÌN TỪ BÊN, quay
#   CÙNG chiều kim đồng hồ. Không chiếu điểm thấp nhất (Câu 3 bài 76: quay NGƯỢC chiều kim đồng hồ, điểm thấp nhất).
# Dự đoán (K10): giọt rời ở điểm bên trái (9 giờ) -> bay hướng nào? ĐÁP ÁN: thẳng lên (tiếp tuyến, theo chiều quay).
# Tiến hành: 3 giọt rời ở 10 giờ 30, 1 giờ 30, 4 giờ 30 -> vệt thẳng, tiếp tuyến.
# Câu chốt (tự suy): bánh quay như trên, giọt rời ở đâu thì bay ngang sang phải? -> điểm cao nhất (12 giờ).
#   Màn không đánh dấu điểm 12 giờ, không vẽ giọt nào rời ở đó.
from engine import *

DRED = (185, 28, 28); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); DBLUE = (29, 78, 216)
TIRE = (55, 60, 72); RIM = (160, 168, 182); DROP = (37, 99, 235); TRL = (96, 165, 250)
CX, CY, R = 540, 640, 240
WA = 2 * math.pi / 4.0                      # tốc độ góc trên màn (chiếu chậm: 1 vòng 4 s)
VPX = R * WA                                # tốc độ giọt trên màn (px/s) = tốc độ vành

def pill(d, cx, cy, s, fill, alpha=1.0, size=58):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(fill, alpha), r=38)
    text(d, (cx, cy), s, size, WHITE, alpha=alpha)

def bar(d, y, t, t0, t1, col, a=1.0, x0=140, x1=940):
    p = clamp((t - t0) / (t1 - t0))
    card(d, (x0, y, x1, y + 70), fill=A(WHITE, a), outline=A(GRAY, a), r=35, w=4)
    xe = x0 + (x1 - x0) * (1 - p)
    if xe - x0 > 40: card(d, (x0, y, xe, y + 70), fill=A(col, a), r=35)

def P(th, cx=CX, cy=CY, r=R): return (cx + r * math.cos(th), cy - r * math.sin(th))
def V(th): return (math.sin(th), math.cos(th))          # hướng vận tốc khi quay CÙNG chiều kim đồng hồ (toạ độ màn)

def dash(d, p0, p1, col, w=5, on=16, off=12):
    L = math.hypot(p1[0] - p0[0], p1[1] - p0[1]); ux, uy = (p1[0] - p0[0]) / L, (p1[1] - p0[1]) / L; s = 0
    while s < L:
        e = min(L, s + on)
        d.line([(p0[0] + ux * s, p0[1] + uy * s), (p0[0] + ux * e, p0[1] + uy * e)], fill=col, width=w); s += on + off

def stage(d, a=1.0):
    card(d, (40, 265, 1040, 1010), fill=A(WHITE, a), outline=A(LIGHT, a), w=3)

def wheel(d, rot, a=1.0, cx=CX, cy=CY, r=R, fork=True, mark=True):
    if fork:                                             # xe dựng ngược: càng xe đi xuống chạm sàn
        d.line([(cx, cy), (cx - 70, cy + r + 90)], fill=A(GRAY, a), width=12)
        d.line([(cx, cy), (cx + 70, cy + r + 90)], fill=A(GRAY, a), width=12)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=A(TIRE, a), width=max(8, int(r * 0.11)))
    ri = r * 0.88
    d.ellipse([cx - ri, cy - ri, cx + ri, cy + ri], outline=A(RIM, a), width=5)
    for k in range(12):
        th = rot + k * math.pi / 6
        d.line([(cx, cy), P(th, cx, cy, ri)], fill=A(RIM, a), width=3)
    d.ellipse([cx - 22, cy - 22, cx + 22, cy + 22], fill=A(TIRE, a))
    # một vạch trắng trên lốp để thấy bánh quay
    if mark:
        p = P(rot, cx, cy, r); d.ellipse([p[0] - 10, p[1] - 10, p[0] + 10, p[1] + 10], fill=A(WHITE, a))

def spin_arrow(d, a=1.0, cx=CX, cy=CY, r=R):
    rr = r + 55
    d.arc([cx - rr, cy - rr, cx + rr, cy + rr], -75, -25, fill=A(ORANGE, a), width=8)   # cung trên-phải, mũi CW
    th = math.radians(25); p1 = P(th, cx, cy, rr); vx, vy = V(th)
    arrow(d, (p1[0] - vx * 4, p1[1] - vy * 4), (p1[0] + vx * 26, p1[1] + vy * 26), A(ORANGE, a), w=8, head=26)

def rot_at(t): return -WA * t

def drop(d, t, thr, tr, a=1.0, keep=True, lmax=250):
    """giọt nằm trên lốp, tới góc thr lúc tr thì rời, bay thẳng theo vận tốc ở đó"""
    if t < tr - 1.2: return
    if t < tr:
        th = thr + WA * (tr - t)
        x, y = P(th, r=R + 14); dot(d, x, y, 15, A(DROP, a)); return
    p0 = P(thr, r=R + 14); vx, vy = V(thr)
    L = min(lmax, VPX * (t - tr))
    p1 = (p0[0] + vx * L, p0[1] + vy * L)
    if keep or L < lmax: d.line([p0, p1], fill=A(TRL, a), width=9)
    if L < lmax: dot(d, p1[0], p1[1], 15, A(DROP, a))

# ---------------- cảnh 1: Dự đoán ----------------
TH9 = math.pi
def s_hook(img, d, t, sc):
    M = sc["M"]
    stage(d); wheel(d, rot_at(t)); spin_arrow(d)
    p = P(TH9, r=R + 14); dot(d, p[0], p[1], 17, DROP)
    text(d, (165, 560), "điểm rời", 55, DBLUE, anchor="mm")
    text(d, (860, 330), "chiều quay", 55, DORANGE)
    k = appear(t, M[1] - 0.2, 0.5)
    if k <= 0: return
    y0 = 1045 + (1 - k) * 30
    card(d, (40, y0, 1040, y0 + 545), fill=A(WHITE, k), outline=A(PURPLE, k), w=6)
    pill(d, W / 2, y0 + 65, "DỰ ĐOÁN", PURPLE, k)
    text(d, (W / 2, y0 + 170), "Giọt rời vành ở điểm bên trái.", 58, INK, alpha=k)
    text(d, (W / 2, y0 + 290), "Ngay lúc rời, bay hướng nào?", 60, PURPLE, alpha=k)
    bar(d, y0 + 440, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, k)

# ---------------- cảnh 2: Tiến hành ----------------
REL = [(3 * math.pi / 4, 1.2), (math.pi / 4, 2.9), (-math.pi / 4, 4.6)]
def s_do(img, d, t, sc):
    M = sc["M"]
    stage(d); wheel(d, rot_at(t)); spin_arrow(d)
    for thr, tr in REL: drop(d, t, thr, tr)
    k1 = appear(t, 0.0, 0.4)
    card(d, (40, 1040, 1040, 1590), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
    text(d, (W / 2, 1160), "180 vòng/phút · chiếu chậm", 58, DORANGE, alpha=k1)
    k2 = appear(t, M[1], 0.4)
    dot(d, 250, 1360, 15, A(DROP, k2)); text(d, (290, 1360), "giọt nước", 58, DBLUE, anchor="lm", alpha=k2)
    d.line([(220, 1460), (280, 1460)], fill=A(TRL, k2), width=9)
    text(d, (290, 1460), "đường giọt bay", 58, DBLUE, anchor="lm", alpha=k2)

# ---------------- cảnh 3: Kết quả ----------------
def s_kq(img, d, t, sc):
    M = sc["M"]
    stage(d); wheel(d, rot_at(t + 7)); spin_arrow(d)
    for thr, tr in REL: drop(d, 9.0, thr, tr, a=0.35)             # vệt cũ mờ
    drop(d, t % 2.8, TH9, 1.2)                                  # giọt rời ở 9 giờ, lặp lại
    k1 = appear(t, 0.4, 0.4)
    card(d, (40, 1040, 1040, 1590), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
    text(d, (W / 2, 1130), "Giọt rời ở điểm bên trái", 58, INK, alpha=k1)
    ka = appear(t, M[1], 0.45)
    if ka <= 0: return
    pill(d, W / 2, 1290, "ĐÁP ÁN · thẳng lên", NAVY, ka)

# ---------------- cảnh 4: Rút ra ----------------
def s_rutra(img, d, t, sc):
    M = sc["M"]
    k1 = appear(t, 0.2, 0.4)
    stage(d, k1); wheel(d, rot_at(t), 0.3 * k1, fork=False)
    th = 3 * math.pi / 4; p = P(th)
    dash(d, (CX, CY), p, A(MUTED, k1))
    kt = clamp((t - 0.8) / 1.2)
    if kt > 0:
        vx, vy = V(th); L = 40 + 190 * kt
        arrow(d, p, (p[0] + vx * L, p[1] + vy * L), A(GREEN, k1), w=9, head=26)
        # dấu vuông góc
        ux, uy = (CX - p[0]) / R, (CY - p[1]) / R; s = 30
        a1 = (p[0] + ux * s, p[1] + uy * s); a2 = (a1[0] + vx * s, a1[1] + vy * s); a3 = (p[0] + vx * s, p[1] + vy * s)
        d.line([a1, a2, a3], fill=A(INK, kt), width=4)
    text(d, (400, 620), "bán kính", 55, INK, alpha=k1)
    kr = appear(t, 0.4, 0.4)
    card(d, (40, 1040, 1040, 1590), fill=A(WHITE, kr), outline=A(LIGHT, kr), w=3)
    pill(d, W / 2, 1110, "RÚT RA", GREEN, kr)
    text(d, (W / 2, 1220), "Bay theo tiếp tuyến", 62, DGREEN, alpha=kr)
    k4 = appear(t, M[1] - 0.1, 0.45)
    if k4 <= 0: return
    pill(d, W / 2, 1360, "CHƯA NÓI ĐƯỢC", NAVY, k4)
    text(d, (W / 2, 1470), "Đã bỏ qua trọng lực", 58, DRED, alpha=k4)

# ---------------- cảnh 5: Bẫy ----------------
def mini(d, cx, cy, t, kind, a):
    r = 150
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=A(TIRE, a), width=16)
    d.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=A(TIRE, a))
    spin_arrow(d, a, cx, cy, r)
    for kk in range(3):                                  # ba vạch trắng trên lốp quay theo bánh
        q = P(rot_at(t) + kk * 2 * math.pi / 3, cx, cy, r); d.ellipse([q[0] - 9, q[1] - 9, q[0] + 9, q[1] + 9], fill=A(WHITE, a))
    th = 3 * math.pi / 4; p = P(th, cx, cy, r + 8)
    if kind == "ban_kinh": ux, uy = math.cos(th), -math.sin(th)
    else: ux, uy = V(th)
    L = 190; arrow(d, p, (p[0] + ux * L, p[1] + uy * L), A(DRED if kind == "ban_kinh" else DGREEN, a), w=8, head=24)
    u = ((t * 0.6) % 1.0) * L
    dot(d, p[0] + ux * u, p[1] + uy * u, 14, A(DROP, a))

def s_bay(img, d, t, sc):
    M = sc["M"]
    a1 = appear(t, 0.15, 0.4)
    card(d, (40, 265, 1040, 1590), fill=A(WHITE, a1), outline=A(DRED, a1), w=6)
    pill(d, W / 2, 335, "BẪY", DRED, a1)
    q = "Giọt văng ra theo bán kính?"
    ks = clamp((t - M[1]) / 0.4); lw = tw(d, q, F(58)); yy = 455
    text(d, (W / 2, yy), q, 58, mix(INK, GRAY, ks), alpha=a1)
    if ks > 0:
        d.line([(W / 2 - lw / 2 - 6, yy + 2), (W / 2 - lw / 2 - 6 + (lw + 12) * ks, yy + 2)], fill=A(DRED, 0.85), width=6)
        text(d, (W / 2 + lw / 2 + 40, yy), "✗", 64, DRED, alpha=ks)
    mini(d, 300, 900, t, "ban_kinh", a1)
    mini(d, 790, 900, t, "tiep_tuyen", a1)
    text(d, (300, 1140), "theo bán kính", 55, INK, alpha=a1)
    text(d, (790, 1140), "tiếp tuyến", 55, INK, alpha=a1)
    kb = appear(t, M[1], 0.4)
    text(d, (300, 1240), "✗", 70, DRED, alpha=kb)
    kc = appear(t, M[1] + 2.0, 0.4)
    text(d, (790, 1240), "✓", 70, DGREEN, alpha=kc)

# ---------------- cảnh 6: Chốt ----------------
def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    stage(d, k); wheel(d, rot_at(t), k, mark=False); spin_arrow(d, k)
    text(d, (860, 330), "chiều quay", 55, DORANGE, alpha=k)
    card(d, (40, 1045, 1040, 1590), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, W / 2, 1115, "THỬ NGHĨ", ORANGE, k)
    text(d, (W / 2, 1225), "Giọt rời ở điểm nào", 58, INK, alpha=k)
    text(d, (W / 2, 1310), "thì bay ngang sang phải?", 60, DORANGE, alpha=k)
    bar(d, 1430, t, 0.9, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, kq, r, b, e = (sc[x] for x in ("hook", "do", "kq", "rutra", "bay", "end"))
    return [(h["t0"] + h["M"][1] - 0.2, "open")] + [(do["t0"] + tr, "tap") for _, tr in REL] + [
            (kq["t0"] + kq["M"][1], "ding"), (r["t0"] + r["M"][1], "tap"), (b["t0"] + b["M"][1], "buzz"),
            (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-trondeu-04", header="VẬT LÍ 10 · VÍ DỤ", footer="Chuyển động tròn đều · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Giọt nước trên bánh xe", draw=s_hook, tail=0.2, caps=[
   ("Xe đạp dựng ngược, lốp ướt.", 3.3),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Ba giọt rời ở ba chỗ.", 3.0),
   ("Nhìn đường bay ngay lúc rời.", 3.4)]),
 dict(key="kq", title="Kết quả", draw=s_kq, tail=0.6, caps=[
   ("Giờ xem điểm rời ban nãy.", 3.2),
   ("Đường bay là đường thẳng.", 3.4)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.6, caps=[
   ("Mũi tên vuông góc bán kính.", 3.6),
   ("Chỉ xét lúc rời.", 3.8)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Văng ra xa tâm?", 2.8),
   ("Không: bay theo tiếp tuyến.", 4.7)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("Dừng lại, tự trả lời.", 5.6)]),
])
