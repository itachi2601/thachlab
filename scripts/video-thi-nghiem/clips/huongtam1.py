# Clip: tn-l10-huongtam-01 - O to qua khuc cua phang: ma sat nghi lam luc huong tam (vi_du, mo phong; v2 2/12/2026)
# So lieu tu content/thi-nghiem/tn-l10-huongtam-01.json: m = 1200 kg, r = 50 m, k = 0,5, g = 10;
#   so_lieu_mau v = 5 ; 10 ; 15 ; 17 m/s -> F_ht 600 ; 2400 ; 5400 ; 6936 N, F_max 6000 N, chi 17 m/s truot.
#   Thanh "ma sat can co" ti le v^2 (2,4 px moi (m/s)^2), vach "ma sat toi da" o v^2 = k.g.r = 250. KHONG hien so N
#   (2400 N, 6000 N, 15,8 m/s la dap so Bai toan muc V; moc clip dat ngay TRUOC muc V).
# Du doan v2 (phien chinh chot, kiem-v1 muc 1): 15 m/s thanh da sat vach (90 %); tang len 17 m/s xe con bam cua khong?
#   Dap an: KHONG, truot - v x 1,13 nhung ma sat can co x 1,28 (v^2) > cho con du x 1,11.
# Duong truot: roi vong cua di ra ngoai GAN THEO TIEP TUYEN (cung ban kinh 3 r, khop "tiep tuyen" cua bai), khong theo
#   ban kinh, khong ve luc li tam.
# Bay = hien_tuong_hay_sai[1] (ve them mot 'luc huong tam' canh ma sat): hai cach ve canh nhau, X ben sai, V sau 2,5 s, giu >= 3 s.
# Chot v3 (ca tu suy, ghi_chu kho): duong uot, ma sat toi da con mot nua (k = 0,25 -> 3000 N); xe 10 m/s cung cua
#   can 2400 N < 3000 N -> BAM (dap khac Du doan). Buoc chua chieu: thanh 10 m/s = 40 % muc kho < 50 %. Dap so khong hien.
from engine import *

R_M, K, G = 50.0, 0.5, 10.0
VMAX2 = K * G * R_M                      # 250 (m/s)^2
SPEEDS = (5, 10, 15, 17)
CX, CY, R = 330, 880, 380                # khuc cua nhin tu tren: tam, ban kinh (7,6 px/m)
HW = 55                                  # nua be rong mat duong
STR1 = 100                               # doan thang vao cua
ARC = R * math.pi / 2
TH_S = math.radians(20); R2 = 3.0 * R    # cho bat dau truot; R2 lon -> gan tiep tuyen
O2 = (CX + (R - R2) * math.cos(TH_S), CY - (R - R2) * math.sin(TH_S))
SKID_LEN = R2 * 0.33
NOTE = (60, 64, 84); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); EMPTY = (148, 140, 128)
GRASS = (214, 236, 200); ROAD = (96, 102, 116); CAR = (13, 148, 136); CAR_D = (8, 90, 84)
FRIC = DORANGE

def pill(d, cx, cy, s, fill, alpha=1.0, size=58):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(fill, alpha), r=38)
    text(d, (cx, cy), s, size, WHITE, alpha=alpha)

def bar(d, y, t, t0, t1, col, a=1.0, x0=110, x1=970):
    p = clamp((t - t0) / (t1 - t0))
    card(d, (x0, y, x1, y + 72), fill=A(WHITE, a), outline=A(EMPTY, a), r=30, w=4)
    xr = x0 + (x1 - x0) * (1 - p)
    if xr - x0 > 40: card(d, (x0, y, xr, y + 72), fill=A(col, a), r=30)

def dashed(d, pts, color, w=5, on=18, off=12):
    acc = 0.0; draw = True
    for p, q in zip(pts, pts[1:]):
        L = math.hypot(q[0] - p[0], q[1] - p[1])
        if L < 0.5: continue
        s = 0.0
        while s < L:
            seg = min(L - s, (on if draw else off) - acc)
            if draw:
                d.line([(p[0] + (q[0] - p[0]) * s / L, p[1] + (q[1] - p[1]) * s / L),
                        (p[0] + (q[0] - p[0]) * (s + seg) / L, p[1] + (q[1] - p[1]) * (s + seg) / L)], fill=color, width=w)
            s += seg; acc += seg
            if acc >= (on if draw else off) - 1e-6: acc = 0.0; draw = not draw

# ---------------- duong, xe ----------------
def lane_pts():
    pts = [(CX + R, CY + STR1)]
    for i in range(0, 91, 3):
        th = math.radians(i); pts.append((CX + R * math.cos(th), CY - R * math.sin(th)))
    pts.append((40, CY - R)); return pts

def road(d, y0=280, a=1.0):
    d.rectangle([40, y0, 1040, CY + STR1 + 10], fill=A(GRASS, a))
    pts = lane_pts()
    d.line(pts, fill=A(ROAD, a), width=2 * HW, joint="curve")
    dashed(d, pts, A(WHITE, 0.8 * a), w=5, on=26, off=22)
    dot(d, CX, CY, 12, A(NAVY, a))
    text(d, (CX, CY + 50), "tâm", 56, NAVY, alpha=a)

def lane_pos(s):
    """vi tri tren lan duong theo quang duong s (px): (x, y, hx, hy, theta | None)."""
    if s < STR1: return CX + R, CY + STR1 - s, 0.0, -1.0, None
    if s < STR1 + ARC:
        th = (s - STR1) / R
        return CX + R * math.cos(th), CY - R * math.sin(th), -math.sin(th), -math.cos(th), th
    s2 = s - STR1 - ARC
    return CX - s2, CY - R, -1.0, 0.0, None

def skid_pos(u):
    ph = TH_S + u / R2
    return O2[0] + R2 * math.cos(ph), O2[1] - R2 * math.sin(ph), -math.sin(ph), -math.cos(ph)

def car(d, x, y, hx, hy, a=1.0, col=CAR, L=86, Wd=48):
    nx, ny = -hy, hx
    pts = [(x + hx * L / 2 + nx * Wd / 2, y + hy * L / 2 + ny * Wd / 2), (x + hx * L / 2 - nx * Wd / 2, y + hy * L / 2 - ny * Wd / 2),
           (x - hx * L / 2 - nx * Wd / 2, y - hy * L / 2 - ny * Wd / 2), (x - hx * L / 2 + nx * Wd / 2, y - hy * L / 2 + ny * Wd / 2)]
    d.polygon(pts, fill=A(col, a), outline=A(NAVY, a))
    wx, wy = x + hx * L * 0.18, y + hy * L * 0.18
    d.polygon([(wx + nx * Wd * 0.36, wy + ny * Wd * 0.36), (wx - nx * Wd * 0.36, wy - ny * Wd * 0.36),
               (wx - hx * 14 - nx * Wd * 0.36, wy - hy * 14 - ny * Wd * 0.36), (wx - hx * 14 + nx * Wd * 0.36, wy - hy * 14 + ny * Wd * 0.36)],
              fill=A((200, 236, 250), a))

def fric(d, x, y, v, a=1.0):
    """mui ten ma sat nghi tu xe chia vao tam, dai ti le v^2."""
    L = v * v * 0.6; ux, uy = CX - x, CY - y; n = math.hypot(ux, uy); ux, uy = ux / n, uy / n
    arrow(d, (x + ux * 30, y + uy * 30), (x + ux * (30 + L), y + uy * (30 + L)), A(FRIC, a), w=9, head=26)

def legend(d, a=1.0):
    card(d, (60, 312, 110, 348), fill=A(FRIC, a), r=8)
    text(d, (125, 330), "ma sát nghỉ", 56, FRIC, anchor="lm", alpha=a)

def run(d, t, v, skid=False, a=1.0, px_per=35.0, trail=True):
    """xe chay tu dau doan thang; tra ve trang thai 'truot'."""
    s = t * v * px_per
    s_sk = STR1 + R * TH_S
    if skid and s > s_sk:
        u = min(s - s_sk, SKID_LEN)
        if trail:
            pts = [skid_pos(k * u / 20)[:2] for k in range(21)]
            if len(pts) > 1: dashed(d, pts, A(RED, a), w=6)
        x, y, hx, hy = skid_pos(u)
        car(d, x, y, hx, hy, a); return True
    x, y, hx, hy, th = lane_pos(s)
    if x < 60: return False
    car(d, x, y, hx, hy, a)
    if th is not None: fric(d, x, y, v, a)
    return False

# ---------------- thanh "ma sat can co" ----------------
BX0, BS = 250, 2.4
XT = BX0 + VMAX2 * BS                    # vach ma sat toi da
def vach(d, y0, y1, a=1.0):
    for y in range(int(y0), int(y1), 26): d.line([(XT, y), (XT, y + 13)], fill=A(NAVY, a), width=4)

def row(d, v, y, grow=1.0, a=1.0):
    text(d, (BX0 - 25, y), f"{v} m/s", 56, INK, anchor="rm", alpha=a)
    w = v * v * BS * grow
    if w > 6: card(d, (BX0, y - 28, BX0 + w, y + 28), fill=A(RED if v * v > VMAX2 else FRIC, a), r=14)

# ---------------- canh 1: du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    road(d); legend(d)
    period = (STR1 + ARC + 300) / (15 * 35.0)
    run(d, t % period, 15)
    vach(d, 1010, 1095); row(d, 15, 1052)
    text(d, (XT + 15, 1052), "tối đa", 56, NAVY, anchor="lm")
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1125 + (1 - a) * 30
    card(d, (40, y0, 1040, y0 + 430), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, W / 2, y0 + 62, "DỰ ĐOÁN", PURPLE, a)
    text(d, (W / 2, y0 + 160), "Tăng lên 17 m/s:", 60, INK, alpha=a)
    text(d, (W / 2, y0 + 245), "xe còn bám cua không?", 60, INK, alpha=a)
    bar(d, y0 + 320, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: tang toc do, thanh ma sat can co ----------------
BY0 = 1180
def s_do(img, d, t, sc):
    M = sc["M"]
    road(d); legend(d)
    i = max(j for j in range(4) if t >= M[j]) if t >= M[0] else 0
    v = SPEEDS[i]; tr = t - M[i] - 0.15
    sk = run(d, max(0.0, tr), v, skid=(v == 17))
    card(d, (600, 290, 1020, 410), fill=WHITE, outline=NAVY, w=4)
    text(d, (810, 350), f"v = {v} m/s", 62, RED if sk else INK)
    if sk: text(d, (810, 460), "trượt!", 62, RED, alpha=appear(tr, 0.3, 0.3))
    text(d, (BX0, BY0 - 75), "ma sát cần có", 56, FRIC, anchor="lm")
    vach(d, BY0 - 40, BY0 + 280)
    text(d, (1030, BY0 + 315), "ma sát tối đa", 56, NAVY, anchor="rm")
    for j in range(i + 1):
        row(d, SPEEDS[j], BY0 + 80 * j, ease((t - M[j] - 0.1) / 0.6), appear(t, M[j], 0.35))

# ---------------- canh 3: dap an + rut ra ----------------
def s_dapan(img, d, t, sc):
    ka = appear(t, -0.5, 0.4)
    road(d, y0=375)
    card(d, (60, 260, 1020, 355), fill=A((220, 252, 231), ka), outline=A(GREEN, ka), w=5)
    text(d, (W / 2, 307), "ĐÁP ÁN · Không, xe trượt", 60, DGREEN, alpha=ka)
    arc = [(CX + R * math.cos(math.radians(k)), CY - R * math.sin(math.radians(k))) for k in range(20, 92, 3)]
    dashed(d, arc, A(GREEN, ka), w=6)
    text(d, (470, 760), "vòng cua", 56, DGREEN, alpha=ka)
    pts = [skid_pos(k * SKID_LEN / 30)[:2] for k in range(31)]
    dashed(d, pts, A(RED, ka), w=6)
    text(d, (1030, 470), "trượt ra", 56, RED, anchor="rm", alpha=ka)
    text(d, (1030, 535), "ngoài vòng cua", 56, RED, anchor="rm", alpha=ka)
    run(d, (t % 2.4), 17, skid=True, trail=False)
    vach(d, 1010, 1180, ka); row(d, 15, 1052, 1.0, ka); row(d, 17, 1132, 1.0, ka)
    kr = appear(t, 3.9, 0.45)
    if kr <= 0: return
    y0 = 1220 + (1 - kr) * 30
    card(d, (40, y0, 1040, y0 + 260), fill=A(WHITE, kr), outline=A(GREEN, kr), w=6)
    pill(d, W / 2, y0 + 62, "RÚT RA", GREEN, kr)
    text(d, (W / 2, y0 + 175), "Tốc độ ×1,13 → ma sát ×1,28", 58, DGREEN, alpha=kr)

# ---------------- canh 4: bay + chua noi duoc ----------------
def diagram(d, tx, ty, ph, two, a=1.0):
    d.ellipse([tx - 210, ty - 210, tx + 210, ty + 210], outline=A(GRAY, a), width=4)
    dot(d, tx, ty, 11, A(NAVY, a)); text(d, (tx - 22, ty), "tâm", 56, NAVY, anchor="rm", alpha=a)
    x, y = tx + 210 * math.cos(ph), ty - 210 * math.sin(ph)
    car(d, x, y, -math.sin(ph), -math.cos(ph), a)
    ux, uy = (tx - x) / 210, (ty - y) / 210; nx, ny = -uy, ux
    offs = (-17, 17) if two else (0,)
    for j, o in enumerate(offs):
        p1 = (x + ux * 32 + nx * o, y + uy * 32 + ny * o); p2 = (x + ux * 150 + nx * o, y + uy * 150 + ny * o)
        arrow(d, p1, p2, A(FRIC if j == 0 else PURPLE, a), w=8, head=24)

def key(d, x, y, col, s, a=1.0):
    card(d, (x, y - 18, x + 46, y + 18), fill=A(col, a), r=8)
    text(d, (x + 60, y), s, 56, col, anchor="lm", alpha=a)

def s_bay(img, d, t, sc):
    M = sc["M"]
    k3 = appear(t, M[3] - 0.1, 0.45); a1 = appear(t, 0.2, 0.4) * (1 - k3)
    ka = appear(t, 0.2, 0.4)
    ph = 0.35 * math.sin(1.8 * t)
    diagram(d, 290, 600, ph, True, ka)
    diagram(d, 800, 600, -ph, False, ka)
    key(d, 120, 880, FRIC, "ma sát", ka); key(d, 120, 950, PURPLE, "thêm lực", ka)

    ks = clamp((t - M[1]) / 0.4); kv = appear(t, M[2], 0.45)
    if ks > 0: text(d, (450, 430), "✗", 110, RED, alpha=ks * (1 - k3))
    if kv > 0: text(d, (960, 430), "✓", 110, GREEN, alpha=kv * (1 - k3))
    if a1 > 0:
        card(d, (40, 1100, 1040, 1330), fill=A(WHITE, a1), outline=A(RED, a1), w=6)
        pill(d, W / 2, 1165, "BẪY", RED, a1)
        q = "“Thêm lực hướng tâm”"
        f = F(60); lw = tw(d, q, f); yy = 1265
        text(d, (W / 2, yy), q, 60, mix(RED, GRAY, ks), alpha=a1)
        if ks > 0: d.line([(W / 2 - lw / 2 - 6, yy + 2), (W / 2 - lw / 2 - 6 + (lw + 12) * ks, yy + 2)], fill=A(RED, 0.85 * a1), width=6)
        kv2 = kv * a1
        if kv2 > 0:
            card(d, (40, 1370, 1040, 1520), fill=A((220, 252, 231), kv2), outline=A(GREEN, kv2), w=5)
            text(d, (W / 2, 1445), "✓ Chỉ ma sát", 58, DGREEN, alpha=kv2)
    if k3 > 0:
        card(d, (40, 1100, 1040, 1520), fill=A(WHITE, k3), outline=A(NAVY, k3), w=6)
        pill(d, W / 2, 1170, "CHƯA NÓI ĐƯỢC", NAVY, k3)
        text(d, (W / 2, 1300), "Số liệu: minh hoạ.", 58, INK, alpha=k3)
        text(d, (W / 2, 1400), "Đường trượt: gần đúng.", 58, INK, alpha=k3)

# ---------------- canh 5: thu nghi ----------------
def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    ec, er = (540, 960), 470
    pts = [(ec[0] + er * math.cos(math.radians(a_)), ec[1] - er * math.sin(math.radians(a_))) for a_ in range(30, 151, 3)]
    d.rectangle([40, 280, 1040, 730], fill=A(GRASS, k))
    d.line(pts, fill=A(ROAD, k), width=2 * HW, joint="curve")
    dashed(d, pts, A(WHITE, 0.8 * k), w=5, on=26, off=22)
    ph = math.radians(150 - (t * 40) % 120)
    car(d, ec[0] + er * math.cos(ph), ec[1] - er * math.sin(ph), math.sin(ph), math.cos(ph), k)
    card(d, (40, 750, 1040, 1560), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, W / 2, 820, "THỬ NGHĨ", ORANGE, k)
    for j, s1 in enumerate(("Đường ướt: ma sát tối đa", "còn nửa. Xe chạy 10 m/s", "có bám được cua?")):
        text(d, (W / 2, 935 + j * 88), s1, 60, INK, alpha=k)
    kg = appear(t, 2.7, 0.45) * k
    if kg > 0:
        card(d, (110, 1190, 970, 1310), fill=A((255, 247, 237), kg), r=24)
        text(d, (W / 2, 1250), "Nhớ thanh 10 m/s", 56, DORANGE, alpha=kg)
    bar(d, 1390, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding"),
            (do["t0"] + do["M"][3] + 0.6, "buzz"), (da["t0"] + 0.1, "ding"), (da["t0"] + 3.9, "tap"),
            (b["t0"] + b["M"][1], "buzz"), (b["t0"] + b["M"][2], "ding"), (b["t0"] + b["M"][3] - 0.1, "tap"),
            (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-huongtam-01", header="VẬT LÍ 10 · MÔ PHỎNG", cues=_cues,
    footer="Lực hướng tâm · thachlab.id.vn", scenes=[
 dict(key="hook", title="Ô tô qua khúc cua phẳng", draw=s_hook, tail=0.2, caps=[
   ("Xe qua cua, 15 m/s.", 2.9),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Tăng dần tốc độ", draw=s_do, tail=0.3, caps=[
   ("Số liệu minh hoạ.", 2.6),
   ("Cần ma sát lớn dần.", 3.0),
   ("Nhìn vạch tối đa.", 2.6),
   ("Vượt vạch: trượt.", 3.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.4, caps=[
   ("Ma sát nghỉ là lực hướng tâm.", 7.6)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Hai cách vẽ lực.", 2.8),
   ("Đếm một lực hai lần.", 2.5),
   ("Chỉ một lực.", 3.4),
   ("Chưa nói được.", 2.8)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.4, caps=[
   ("Dừng lại, tự trả lời.", 7.1)]),
])
