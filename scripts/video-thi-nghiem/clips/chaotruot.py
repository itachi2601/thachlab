# Clip: tn-l10-dong-nang-the-nang-03 (dung chung hop tn-l10-co-nang-bao-toan-03) - van truot trong long chao (halfpipe)
# (2/12/2026, nhom C vi_du, cong moi: --do-chu 0 LOI, chu >= 56 px khi ve, K10, cau chot A-D ra khung web).
# So lieu: kho tn-l10-co-nang-bao-toan-03 (m = 50 kg, g = 10, vA dai 0-4 m/s, zA dai 1-5 m; ket_qua_ky_vong:
#   "day da 2 m/s ... toi mep ben kia con 2 m/s, cao them toi da 0,2 m"). Clip dung ca tu suy trong dai tham_so de KHONG
#   lo dap so Bai toan mau cua ca hai bai (3,2 m / 1600 J / 8 m/s; 18 m / 72 000 J / 20 m/s):
#   zA = 1,8 m, vA = 2 m/s -> Wt = 900 J, Wd = 100 J, tong 1000 J; day O: v = sqrt(40) ~ 6,3 m/s; mep ben kia 2 m/s; +0,2 m.
#   (Wd = 900 J o 6 m/s trung vi du "Lan 50 kg luot 6 m/s" bai 25 - chi la vi du, khong phai cau hoi.)
# Du doan (khong trung cau Du doan mo bai 26 "khong day thi len toi dau" - clip them cu day da):
#   day da 2 m/s o mep A cao 1,8 m, bo ma sat: toi mep ben kia (cung 1,8 m) Lan the nao? -> roi mep voi dung 2 m/s.
# Thu nghi (= cau_chot khung web): van day 2 m/s, ma sat + luc can lay 150 J toi luc dung -> z max = 850/500 = 1,7 m.
#   Nhieu: 1,5 m (quen dong nang day da), 1,8 m (coi nhu dung dung mep), 2,0 m (bo ma sat). Dap so KHONG hien tren man.
from engine import *

G_, MKG, ZA, V0, R_, LF = 10.0, 50.0, 1.8, 2.0, 1.8, 1.0
QA = math.pi * R_ / 2; LT = 2 * QA + LF                  # chieu dai cung moi ben, ca duong truot (m)
W_TOT = MKG * G_ * ZA + 0.5 * MKG * V0 ** 2              # 1000 J

def _kiem_so():
    import json
    base = os.path.join(HERE, "..", "..", "content", "thi-nghiem")
    k = json.load(open(os.path.join(base, "tn-l10-co-nang-bao-toan-03.json")))
    tp = {p["ky_hieu"]: p for p in k["tham_so"]}
    assert tp["m"]["mac_dinh"] == MKG and tp["g"]["gia_tri"] == G_
    assert tp["zA"]["min"] <= ZA <= tp["zA"]["max"] and tp["vA"]["min"] <= V0 <= tp["vA"]["max"]
    assert "0,2 m" in k["ket_qua_ky_vong"] and "2 m/s" in k["ket_qua_ky_vong"]
    assert abs(W_TOT - 1000) < 1e-9 and abs(MKG * G_ * ZA - 900) < 1e-9
    assert f"{math.sqrt(V0 ** 2 + 2 * G_ * ZA):.1f}" == "6.3"
    assert abs(V0 ** 2 / (2 * G_) - 0.2) < 1e-12
    assert abs((W_TOT - 150) / (MKG * G_) - 1.7) < 1e-12                     # cau chot (ca tu suy)
    assert abs((MKG * G_ * ZA - 150) / (MKG * G_) - 1.5) < 1e-12            # nhieu: quen day da
    k2 = json.load(open(os.path.join(base, "tn-l10-dong-nang-the-nang-03.json")))
    assert "tn-l10-co-nang-bao-toan-03" in k2["so_lieu_mau"]["ghi_chu"]      # kho bai 25 tro sang ca dung chung
_kiem_so()

DBLUE = (29, 78, 216); DRED = (185, 28, 28); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8)
CET = (234, 88, 12); CED = (37, 99, 235)                 # mau Wt (cam) / Wd (xanh)
CONC = (214, 206, 192); SKIN = (250, 204, 120)

def eq(d, cx, cy, s, size, color=INK, alpha=1.0, anchor="m"):
    """Chuoi cong thuc: _{..} chi so duoi (>= 56 px)."""
    fs = []
    for p in [p for p in re.split(r"(_\{[^}]*\})", s) if p]:
        if p.startswith("_{"): fs.append((p[2:-1], F(max(56, size * 0.7)), size * 0.24))
        else: fs.append((p, F(size), 0))
    tot = sum(tw(d, p, f) for p, f, _ in fs)
    x = cx - tot / 2 if anchor == "m" else (cx - tot if anchor == "r" else cx)
    for p, f, dy in fs:
        dtext(d, (x, cy + dy), p, f, color, alpha, "lm"); x += tw(d, p, f)
    return tot

def pill(d, cx, cy, s, col, a=1.0, size=56):
    pw = tw(d, s, F(size)) + 64
    cx = clamp(cx, 40 + pw / 2, 1040 - pw / 2)
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(col, a), r=40)
    text(d, (cx, cy), s, size, WHITE, alpha=a)

def dashed(d, p0, p1, col, w=4, on=16, off=12):
    L = math.dist(p0, p1); n = int(L // (on + off)) + 1
    for i in range(n):
        a = i * (on + off) / L; b = min(1, (i * (on + off) + on) / L)
        if a >= 1: break
        d.line([(p0[0] + (p1[0] - p0[0]) * a, p0[1] + (p1[1] - p0[1]) * a),
                (p0[0] + (p1[0] - p0[0]) * b, p0[1] + (p1[1] - p0[1]) * b)], fill=col, width=w)

# ---------------- hinh hoc long chao (m) ----------------
def geo(s):
    """s tu mep trai -> (x, z, nx, nz): x tu tam, z tu day, (nx, nz) phap tuyen huong vao long chao."""
    s = clamp(s, 0, LT)
    if s <= QA:
        th = math.pi / 2 - s / R_
        return -LF / 2 - R_ * math.sin(th), R_ - R_ * math.cos(th), math.sin(th), math.cos(th)
    if s <= QA + LF:
        return -LF / 2 + (s - QA), 0.0, 0.0, 1.0
    ph = (s - QA - LF) / R_
    return LF / 2 + R_ * math.sin(ph), R_ - R_ * math.cos(ph), -math.sin(ph), math.cos(ph)

def sim(v0, loss=0.0, tmax=12.0, dt=1e-4, rec=1 / 400):
    """Mo phong theo nang luong (moi kg): e = v^2/2 + g z, de/ds = -loss. Tra ve list (t, kieu, gia tri)."""
    out = []; s = 0.0005; dr = 1; e = 0.5 * v0 ** 2 + G_ * ZA; mode = "p"; za = vz = 0.0; side = 1; t = 0.0; nxt = 0.0
    while t <= tmax:
        if t >= nxt:
            out.append((t, mode, s if mode == "p" else za, side)); nxt += rec
        if mode == "p":
            z = geo(s)[1]; v = math.sqrt(max(0.0, 2 * (e - G_ * z)))
            v = max(v, 0.03)
            sn = s + dr * v * dt
            if 2 * (e - G_ * geo(sn)[1]) < 0: dr = -dr
            else:
                s = sn; e -= loss * v * dt
                if s >= LT or s <= 0:
                    vv = math.sqrt(max(0.0, 2 * (e - G_ * ZA)))
                    if vv > 0.05: mode = "a"; za = ZA; vz = vv; side = 1 if s >= LT else -1
                    else: dr = -dr
                    s = clamp(s, 0, LT)
        else:
            za += vz * dt; vz -= G_ * dt
            if za <= ZA and vz < 0:
                mode = "p"; dr = -side; s = LT - 0.0005 if side > 0 else 0.0005
        t += dt
    return out

def state_at(tr, t):
    i = int(clamp(t * 400, 0, len(tr) - 1)); return tr[i]

def screen(st, cx, yb, px):
    """-> (X, Y dat chan, nx, ny man hinh, z)"""
    _, mode, val, side = st
    if mode == "p":
        x, z, nx, nz = geo(val)
    else:
        x, z, nx, nz = (side * (LF / 2 + R_), val, -side, 0.0)
    return cx + x * px, yb - z * px, nx, -nz, z

def pipe(d, cx, yb, px, alpha=1.0, lip_dash=False):
    c = lambda col: A(col, alpha)
    pts = [(cx + geo(LT * i / 160)[0] * px, yb - geo(LT * i / 160)[1] * px) for i in range(161)]
    xl, xr = pts[0][0], pts[-1][0]; yl = pts[0][1]
    d.polygon(pts + [(xr + 60, yl), (xr + 60, yb + 40), (xl - 60, yb + 40), (xl - 60, yl)], fill=c(CONC))
    d.line([(xl - 60, yl)] + pts + [(xr + 60, yl)], fill=c(NAVY), width=7, joint="curve")
    if lip_dash: dashed(d, (xl, yl), (xr, yl), A(GRAY, alpha), w=4)

def skater(d, X, Y, nx, ny, sc=1.4, alpha=1.0, col=PURPLE):
    tx, ty = -ny, nx                                       # tiep tuyen
    b = 34 * sc
    d.line([(X - tx * b + nx * 6, Y - ty * b + ny * 6), (X + tx * b + nx * 6, Y + ty * b + ny * 6)], fill=A(NAVY, alpha), width=int(9 * sc))
    hx, hy = X + nx * 74 * sc, Y + ny * 74 * sc
    d.line([(X + nx * 12 * sc, Y + ny * 12 * sc), (hx, hy)], fill=A(col, alpha), width=int(16 * sc))
    r = 19 * sc; d.ellipse([hx + nx * r - r, hy + ny * r - r, hx + nx * r + r, hy + ny * r + r], fill=A(SKIN, alpha), outline=A(NAVY, alpha), width=3)

# hinh lon (hook, chay): PX 190 px/m, day y 940, mep y 598, mep x 103 .. 977 (mp4 <= 65 + 0,88*1040 = 980)
CX, YB, PX = 540, 940, 190
YL = YB - ZA * PX

# ---------------- canh 1: Du doan (K10: chi cau hoi + hinh) ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    pipe(d, CX, YB, PX)
    st = (0, "p", 0.0005, 1); X, Y, nx, ny, _ = screen(st, CX, YB, PX)
    skater(d, X, Y, nx, ny)
    arrow(d, (215, 400), (215, 560), DGREEN, w=8, head=24)
    text(d, (250, 440), "đẩy 2 m/s", 56, DGREEN, anchor="lm")
    text(d, (250, 520), "50 kg", 56, INK, anchor="lm")
    dashed(d, (X, YL), (CX + (LF / 2 + R_) * PX, YL), GRAY, w=4)
    text(d, (CX, YL + 52), "hai mép cao 1,8 m", 56, INK)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1030 + (1 - a) * 30
    card(d, (50, y0, 1030, y0 + 520), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, W / 2, y0 + 70, "DỰ ĐOÁN", PURPLE, a)
    text(d, (W / 2, y0 + 185), "Bỏ ma sát.", 58, INK, alpha=a)
    text(d, (W / 2, y0 + 290), "Tới mép bên kia thì sao?", 62, PURPLE, alpha=a)
    p = clamp((t - M[1] - 0.4) / (sc["T"] - 0.3 - M[1] - 0.4))          # thanh dem lien, rut tu phai sang trai
    card(d, (120, y0 + 375, 960, y0 + 475), fill=A(WHITE, a), outline=A(GRAY, a), r=24, w=4)
    if p < 1: card(d, (120, y0 + 375, 120 + 840 * (1 - p), y0 + 475), fill=A(PURPLE, a), r=24)

# ---------------- canh 2: chay that (tua cham x3, dung hinh o 4 diem) ----------------
TR = sim(V0, tmax=6.0)
def _first(cond):
    for st in TR:
        if cond(st): return st[0]
T_O = _first(lambda st: st[1] == "p" and st[2] >= LT / 2)
T_LIP = _first(lambda st: st[1] == "a")
T_APX = T_LIP + V0 / G_
SLOW = 3.0
# (thoi luong video, real dau, real cuoi); dong bang khi dau == cuoi
PLAN = [(1.5, 0, 0), (SLOW * T_O, 0, T_O), (1.4, T_O, T_O), (SLOW * (T_LIP - T_O), T_O, T_LIP), (2.0, T_LIP, T_LIP),
        (SLOW * (T_APX - T_LIP), T_LIP, T_APX), (1.6, T_APX, T_APX), (6.0, T_APX, T_APX + 2.0)]
KEYS = []; _tt = 0.0
for _du, _a, _b in PLAN:
    if _a == _b: KEYS.append(_tt)
    _tt += _du
def real_t(t):
    for du, a, b in PLAN:
        if t < du: return a if a == b else a + (b - a) * t / du, a == b
        t -= du
    return PLAN[-1][2], False

FRZ = {0: ("v = 2 m/s", "900 J", "100 J"), 1: ("v ≈ 6,3 m/s", "0", "1000 J"), 2: ("v = 2 m/s", "900 J", "100 J"),
       3: ("+0,2 m", "1000 J", "0")}

def bars(d, wt, wd, vals=None, ka=1.0, y0=1090):
    for j, (lab, val, col) in enumerate((("W_{t}", wt, CET), ("W_{đ}", wd, CED))):   # v2: bo cot "tong" (bai 25 chua hoc co nang)
        y = y0 + j * 150
        if j < 2: eq(d, 70, y, lab, 64, col, anchor="l")
        else: text(d, (70, y), lab, 56, col, anchor="lm")
        d.rectangle([220, y - 32, 820, y + 32], fill=(248, 246, 240), outline=NAVY, width=3)
        L = 600 * val / W_TOT
        if L > 1: d.rectangle([223, y - 29, 220 + L - 3 if L > 6 else 223, y + 29], fill=col)
        if vals: text(d, (1040, y), vals[j], 58, col, anchor="rm", alpha=ka)

def s_run(img, d, t, sc):
    tr, frozen = real_t(t)
    st = state_at(TR, tr)
    pipe(d, CX, YB, PX, lip_dash=True)
    X, Y, nx, ny, z = screen(st, CX, YB, PX)
    skater(d, X, Y, nx, ny)
    wt = MKG * G_ * clamp(z, 0, 9); wd = max(0.0, W_TOT - wt)
    vals = None; ka = 1.0
    if frozen:
        i = min(range(len(KEYS)), key=lambda i: abs(KEYS[i] - t) if KEYS[i] <= t else 99)
        lab, a1, a2 = FRZ[i]; ka = appear(t, KEYS[i], 0.3); vals = (a1, a2)
        if i == 3:
            yA = YB - (ZA + 0.2) * PX
            d.line([(X - 150, yA), (X + 40, yA)], fill=A(DORANGE, ka), width=5)
            text(d, (X - 170, yA - 10), lab, 58, DORANGE, anchor="rm", alpha=ka)
        else:
            pill(d, X + nx * 260, 380 if i != 1 else 700, lab, NAVY, ka, size=56)
    bars(d, wt, wd, vals, ka)

# ---------------- canh 3: Dap an ----------------
def s_dapan(img, d, t, sc):
    k0 = appear(t, 0.3, 0.4)
    pill(d, W / 2, 330, "ĐÁP ÁN · rời mép với 2 m/s", NAVY, k0, size=58)
    g = ease(clamp((t - 0.6) / 1.0))
    yb, ht = 1010, 460
    for x0, lab in ((170, "mép trái"), (770, "mép phải")):
        d.rectangle([x0, yb - ht, x0 + 140, yb], fill=(248, 246, 240), outline=NAVY, width=3)
        ho = ht * 0.9 * g; hd = ht * 0.1 * g
        if ho > 4: d.rectangle([x0 + 3, yb - ho, x0 + 137, yb - 3], fill=CET)
        if hd > 2: d.rectangle([x0 + 3, yb - ho - hd, x0 + 137, yb - ho], fill=CED)
        text(d, (x0 + 70, yb + 60), lab, 56, INK, alpha=k0)
    kl = appear(t, 2.4, 0.4)
    if kl > 0:
        eq(d, W / 2, yb - ht * 0.45, "W_{t} = 900 J", 60, DORANGE, alpha=kl)
        eq(d, W / 2, yb - ht * 0.95 - 30, "W_{đ} = 100 J", 60, DBLUE, alpha=kl)
    kc = appear(t, 4.5, 0.4)
    if kc > 0:
        card(d, (90, 1150, 990, 1390), fill=A((236, 253, 243), kc), outline=A(GREEN, kc), w=5)
        eq(d, W / 2, 1220, "W_{t} giảm bao nhiêu,", 60, DGREEN, alpha=kc)
        eq(d, W / 2, 1320, "W_{đ} tăng bấy nhiêu.", 60, DGREEN, alpha=kc)
    km = appear(t, sc["M"][2], 0.4)
    if km > 0:                                   # "chua noi duoc": long chao that, ma sat -> len thap dan (khong ghi so)
        pipe(d, CX, 1600, 93, alpha=km)
        st = state_at(TRL, (t - sc["M"][2]) * 1.4 + 0.2)
        X, Y, nx, ny, _ = screen(st, CX, 1600, 93)
        skater(d, X, Y, nx, ny, sc=0.75, alpha=km)

# ---------------- canh 4: Bay (hai luot canh nhau) ----------------
PXB = 120
TR0 = sim(0.0, tmax=14.0); TR2 = sim(V0, tmax=14.0)
LANES = ((TR0, 640, "Không đẩy", "1,8 m", ZA), (TR2, 1010, "Đẩy 2 m/s", "2,0 m", ZA + 0.2))
def s_bay(img, d, t, sc):
    for tr, yb, lab, hl, zm in LANES:
        text(d, (60, yb - 300), lab, 58, INK, anchor="lm")
        pipe(d, CX, yb, PXB, lip_dash=True)
        st = state_at(tr, t / 1.6)
        X, Y, nx, ny, z = screen(st, CX, yb, PXB)
        skater(d, X, Y, nx, ny, sc=0.9)
        if t / 1.6 > 0.95 * (T_LIP if zm > ZA else T_LIP + 0.3):
            ym = yb - zm * PXB
            d.line([(CX + 2.2 * PXB, ym), (CX + 2.8 * PXB, ym)], fill=DORANGE, width=5)
            text(d, (CX + 2.85 * PXB, ym), hl, 56, DORANGE, anchor="lm")
    kx = appear(t, 2.6, 0.4)
    if kx <= 0: return
    y0 = 1110
    card(d, (40, y0, 1040, y0 + 430), fill=WHITE, outline=DRED, w=6)
    s = "✗ Đáy nhanh nhất nên lên quá mép"
    text(d, (W / 2, y0 + 110), s, 56, DRED, alpha=kx)
    ks = appear(t, 4.6, 0.5)
    if ks > 0:
        lw = tw(d, s, F(56))
        d.line([(W / 2 - lw / 2, y0 + 112), (W / 2 - lw / 2 + lw * ks, y0 + 112)], fill=(140, 15, 15), width=7)
    text(d, (W / 2, y0 + 290), "✓ Quá mép nhờ cú đẩy", 60, DGREEN, alpha=appear(t, 5.2, 0.4))

# ---------------- canh 5: Chua noi duoc ----------------
TRL = sim(0.0, loss=2.2, tmax=12.0)
def s_gioihan(img, d, t, sc):
    card(d, (40, 230, 1040, 420), fill=WHITE, outline=NAVY, w=6)
    text(d, (W / 2, 325), "Chưa xét: ma sát, lực cản", 60, NAVY)
    pipe(d, CX, YB, PX)
    st = state_at(TRL, t / 1.2 + 0.2)
    X, Y, nx, ny, _ = screen(st, CX, YB, PX)
    skater(d, X, Y, nx, ny)

# ---------------- canh 6: Chot + THU NGHI (= cau_chot khung web) ----------------
def s_end(img, d, t, sc):
    k1 = appear(t, 0.3, 0.45)                    # v2: bo khung xanh cong thuc (gop y kiem-v1 muc 8)
    card(d, (40, 300, 1040, 1320), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pill(d, W / 2, 380, "THỬ NGHĨ", ORANGE, k1)
    text(d, (W / 2, 520), "Vẫn đẩy 2 m/s ở mép trái.", 58, INK, alpha=k1)
    text(d, (W / 2, 630), "Ma sát lấy mất 150 J.", 58, INK, alpha=k1)
    text(d, (W / 2, 770), "Lên cao nhất bao nhiêu", 60, DORANGE, alpha=k1)
    text(d, (W / 2, 860), "so với đáy?", 60, DORANGE, alpha=k1)
    p = clamp((t - 0.9) / (sc["T"] - 0.2 - 0.9))
    card(d, (120, 1020, 960, 1140), fill=A(WHITE, k1), outline=A(GRAY, k1), r=24, w=4)
    if p < 1: card(d, (120, 1020, 120 + 840 * (1 - p), 1140), fill=A(DORANGE, k1), r=24)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, r, da, b, e = sc["hook"], sc["run"], sc["dapan"], sc["bay"], sc["end"]
    return ([(h["t0"] + h["M"][1] - 0.2, "open"), (r["t0"] + 1.5 - 0.05, "tap")] +
            [(r["t0"] + k, "tick") for k in KEYS[1:]] +
            [(da["t0"] + 0.3, "ding"), (b["t0"] + 2.6, "buzz"), (e["t0"] + 0.3, "open")])

CLIP = dict(id="tn-l10-dong-nang-the-nang-03", header="VẬT LÍ 10 · MÔ PHỎNG", footer="Mô phỏng, không theo tỉ lệ · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Lòng chảo trượt ván", draw=s_hook, tail=0.3, caps=[
   ("Lan đẩy đà ở mép trái.", 3.0),
   ("Dừng lại, tự đoán.", 5.4)]),
 dict(key="run", title="Trượt qua lòng chảo", draw=s_run, tail=0.2, caps=[
   ("Tua chậm ba lần.", KEYS[1] - 0.4),
   ("Đáy: động năng lớn nhất.", KEYS[2] - KEYS[1]),
   ("Tới mép, chưa dừng.", KEYS[3] - KEYS[2]),
   ("Bay lên thêm rồi rơi lại.", 3.4)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.2, caps=[
   ("Hai mép cùng độ cao.", 3.0),
   ("Mất độ cao, thêm tốc độ.", 4.2),
   ("Chưa xét ma sát.", 3.0)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Có đẩy và không đẩy.", 3.4),
   ("Nhanh nhờ mất độ cao.", 4.6)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.2, caps=[
   ("Dừng lại, tự tính.", 7.0)]),
])
