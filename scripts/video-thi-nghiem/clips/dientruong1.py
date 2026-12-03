# Clip: tn-l11-dien-truong-01 - Thuoc nhua co toc hut mau giay khi chua cham (nhom B vi_du, mo phong dung hinh, v2 3/12/2026)
# Vi tri (phien chinh chot): gan SAU muc II.3 (cong thuc E = k|Q|/(eps r^2)), truoc Cau 2. Ki nang moi: E ti le voi Q nguon.
# So lieu: kho so_lieu_mau (Q = 5 nC): d = 2 cm -> E = 112 500 V/m. Tu suy (Q trong dai tham_so 1-20 nC, ghi kho):
#   Q = 10 nC -> 225 000 V/m ; Q = 15 nC -> 337 500 V/m (cung d = 2 cm).
# Canh: Du doan (K10: chi cau hoi + hinh; co them, Q gap doi, giu 2 cm: E?) -> Tien hanh (co them 2 lan, Q 5 -> 10 -> 15 nC;
#   bang Q - E; giay bat len nhieu dan) -> Dap an (gap doi; cot E 1:2:3; giay nhiem dien huong ung) -> Bay ("gio keo giay",
#   hai khung chua co / da co, cung d = 2 cm) + Chua noi duoc -> THU NGHI: Q gap doi lan dau VA d = 4 cm: E? (tu suy: 2 . 112 500 / 4
#   = 56 250 V/m, mot nua lan dau; so nay khong hien trong clip; buoc chua chieu: ghep Q va 1/d^2).
# Khong trung: mo bai (vi sao hut), Cau 2 (r x3 -> /9), hop can dien tu tn-l11-dien-truong-02 (q thu giam -> E giu nguyen; r x2 -> /4).
# Dau thuoc: ve "−" (thuoc nhua co toc); kho chi cho |Q|. E huong ve thuoc.
from engine import *

D_CM = 2
ROWS = [(5, 112500), (10, 225000), (15, 337500)]             # (Q nC, E V/m) tai d = 2 cm
def _kiem_so():
    import json, os
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l11-dien-truong-01.json")))
    assert [D_CM, ROWS[0][1]] in k["so_lieu_mau"]["hang"]
    for q, E in ROWS: assert abs(9e9 * q * 1e-9 / (D_CM / 100) ** 2 - E) < 1
    assert abs(9e9 * 10e-9 / 0.04 ** 2 - 56250) < 1           # ca chot (tu suy)
_kiem_so()

def so(v): return f"{v:,}".replace(",", " ")
ROD = (226, 196, 120); DRED = (185, 28, 28); DORANGE = (176, 64, 8); DGREEN = (20, 83, 45)
EMPTY = (148, 140, 128); PEACH = (255, 237, 213); PAPER = (250, 250, 245); WOOD = (180, 140, 95)

def pill(d, s, y, a, color=NAVY, size=58, cx=W / 2):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, y - 40, cx + pw / 2, y + 40), fill=A(color, a), r=38)
    text(d, (cx, y), s, size, WHITE, alpha=a)

def bar(d, y, t, t0, t1, col, a=1.0):
    """Thanh dem lien (khong chia cham), rut dan tu phai sang trai."""
    p = clamp((t - t0) / (t1 - t0))
    d.rounded_rectangle([110, y, 970, y + 110], radius=24, fill=A(LIGHT, a))
    if p < 1: d.rounded_rectangle([110, y, 110 + max(48, 860 * (1 - p)), y + 110], radius=24, fill=A(col, a))

# ---------------- hinh: thuoc + giay tren ban (khung nguon 1080x1920) ----------------
TY, PX = 900, 80                       # mat ban (y), px / cm
BITS = (330, 425, 520, 615, 710)       # x tam 5 mau giay
def yb(dcm): return TY - dcm * PX      # mep duoi thuoc khi cach giay dcm

def ruler(d, dcm, nrow=1, x0=150, x1=950, a=1.0, pop=1.0):
    """nrow: so hang dau − (1 hang = Q 5 nC); hang cuoi hien dan theo pop."""
    y = yb(dcm)
    d.rectangle([x0, y - 110, x1, y], fill=A(ROD, a), outline=A(NAVY, a), width=3)
    for r in range(nrow):
        al = a * (pop if r == nrow - 1 and nrow > 1 else 1.0)
        if al <= 0: continue
        for j in range(8): text(d, (x0 + 60 + j * 95 + r * 33, y - 88 + r * 33), "−", 58, NAVY, alpha=al)

def table_top(d, x0=60, x1=1020):
    d.rectangle([x0, TY, x1, TY + 30], fill=WOOD, outline=NAVY, width=3)

def bit(d, x, y):
    d.rectangle([x - 26, y - 9, x + 26, y + 9], fill=PAPER, outline=NAVY, width=3)

def dim(d):
    y0 = yb(D_CM)
    d.line([(775, y0 + 6), (775, TY - 6)], fill=NAVY, width=4)
    for yy in (y0 + 6, TY - 6): d.line([(760, yy), (790, yy)], fill=NAVY, width=4)
    text(d, (805, (y0 + TY) / 2), "2 cm", 56, INK, anchor="lm")

ORDER = (2, 1, 3, 0, 4)
def scene_rig(d, nrow, stuck=0, wob=0.0, t=0.0, jump=None, pop=1.0, x0=150):
    """stuck: so mau giay (tu giua) da dinh thuoc; jump=(i, k) mau dang bay len."""
    table_top(d); ruler(d, D_CM, nrow, x0=x0, pop=pop); dim(d)
    up = set(ORDER[:stuck]); ytop = yb(D_CM) + 11
    for i, x in enumerate(BITS):
        if i in up: bit(d, x, ytop)
        elif jump and jump[0] == i: bit(d, x, lerp(TY - 9, ytop, ease(jump[1])))
        else: bit(d, x, TY - 9 - abs(math.sin(t * 9 + i)) * wob)

def ecard(d, q, E, a=1.0):
    card(d, (60, 280, 1020, 470), fill=A(WHITE, a), outline=A(NAVY, a), w=4)
    text(d, (100, 330), "Điện tích Q", 56, INK, anchor="lm", alpha=a)
    text(d, (980, 330), f"{q} nC" if q else "…", 60, INK, anchor="rm", alpha=a)
    text(d, (100, 420), "E tại giấy", 56, INK, anchor="lm", alpha=a)
    text(d, (980, 420), f"{so(E)} V/m" if E else "…", 60, BLUE, anchor="rm", alpha=a)

# ---------------- canh 1: Du doan (K10: chi cau hoi + hinh) ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    xs = lerp(-820, 150, ease((t - 0.2) / 1.2))            # thuoc truot vao tu trai, dung o 2 cm
    table_top(d)
    for i, x in enumerate(BITS): bit(d, x, TY - 9 - (abs(math.sin(t * 9 + i)) * 6 if t > 1.4 else 0))
    ruler(d, D_CM, 1, x0=xs, x1=xs + 800)
    if t > 1.4: dim(d)
    ke = appear(t, 1.5, 0.4)
    if ke > 0: ecard(d, ROWS[0][0], ROWS[0][1], ke)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1010 + (1 - a) * 40
    card(d, (50, y0, 1030, y0 + 560), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, "DỰ ĐOÁN", y0 + 62, a, PURPLE)
    for j, s in enumerate(("Cọ thêm: điện tích gấp đôi.", "Vẫn cách 2 cm. E tại giấy?")):
        text(d, (W / 2, y0 + 190 + j * 95), s, 62, INK, alpha=a)
    bar(d, y0 + 440, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: Tien hanh ----------------
STEPS = [0.4, 3.8, 7.2]                                     # lan 1 (Q 5), co them -> Q 10, co them -> Q 15
XC = (330, 720)
def tbl(d, n, y=990):
    card(d, (140, y, 940, y + 400), fill=WHITE, outline=NAVY, w=4)
    text(d, (XC[0], y + 55), "Q (nC)", 56, NAVY); text(d, (XC[1], y + 55), "E (V/m)", 56, NAVY)
    d.line([(170, y + 100), (910, y + 100)], fill=LIGHT, width=4)
    for i in range(n):
        yy = y + 155 + i * 85; q, E = ROWS[i]
        text(d, (XC[0], yy), str(q), 58, INK); text(d, (XC[1], yy), so(E), 58, BLUE)

def s_do(img, d, t, sc):
    nrow, n, qs, Es, pop = 1, 1, ROWS[0][0], ROWS[0][1], 1.0
    for i, ts in enumerate(STEPS[1:], start=1):
        if t >= ts:
            nrow = i + 1; pop = clamp((t - ts) / 0.6)
            qs, Es = (ROWS[i] if t >= ts + 0.9 else (None, None))
            if t >= ts + 1.2: n = i + 1
    stuck, jump, wob = 0, None, 6.0
    if t >= 1.0:                                            # Q 5 nC: mot mau bat len
        k = (t - 1.0) / 0.3; jump = (ORDER[0], k) if k < 1 else None; stuck = 0 if k < 1 else 1
    for i, ts in enumerate(STEPS[1:], start=1):            # moi lan co them: them mau bat len
        if t >= ts + 0.7:
            goal = 3 if i == 1 else 5; prev = 1 if i == 1 else 3
            k = clamp((t - ts - 0.7) / 0.9); stuck = prev + int(k * (goal - prev) + 1e-9); jump = None
            wob = 9.0
    ecard(d, qs, Es)
    scene_rig(d, nrow, stuck=stuck, wob=wob, t=t, jump=jump, pop=pop)
    tbl(d, n)

# ---------------- canh 3: Dap an + rut ra ----------------
def s_dapan(img, d, t, sc):
    M = sc["M"]
    pill(d, "ĐÁP ÁN · gấp đôi", 300, 1.0)
    base, Hh = 900, 420
    text(d, (110, 400), "E tại giấy (V/m)", 56, NAVY, anchor="lm")
    d.line([(120, base), (960, base)], fill=NAVY, width=4)
    for j, (cx, (q, E), col) in enumerate(((260, ROWS[0], BLUE), (540, ROWS[1], ORANGE), (820, ROWS[2], GRAY))):
        k = appear(t, 0.3 + 0.4 * j, 0.6); h = Hh * E / ROWS[2][1] * k
        d.rectangle([cx - 80, base - h, cx + 80, base], fill=col)
        text(d, (cx, base + 50), f"{q} nC", 56, INK)
        if t >= 2.6: text(d, (cx, base - h - 38), so(E), 56, INK)
    assert abs(ROWS[1][1] / ROWS[0][1] - 2) < 1e-9 and abs(ROWS[2][1] / ROWS[0][1] - 3) < 1e-9   # cot ve dung 1 : 2 : 3
    kr = appear(t, M[1] - 0.1, 0.45)                         # giay nhiem dien huong ung
    if kr > 0:
        card(d, (40, 1000, 1040, 1570), fill=A(WHITE, kr), outline=A(NAVY, kr), w=4)
        d.rectangle([190, 1050, 890, 1110], fill=A(ROD, kr), outline=A(NAVY, kr), width=3)
        for x in range(250, 880, 110): text(d, (x, 1080), "−", 58, NAVY, alpha=kr)
        d.rectangle([330, 1250, 750, 1390], fill=A(PAPER, kr), outline=A(NAVY, kr), width=4)
        for x in range(380, 720, 85):
            text(d, (x, 1282), "+", 56, RED, alpha=kr); text(d, (x, 1358), "−", 56, BLUE, alpha=kr)
        arrow(d, (850, 1330), (850, 1160), A(RED, kr), w=8, head=22)
        text(d, (880, 1245), "hút", 56, DRED, anchor="lm", alpha=kr)
        text(d, (300, 1320), "giấy", 56, INK, anchor="rm", alpha=kr)
    kk = appear(t, M[1] + 2.6, 0.45)
    if kk > 0:
        card(d, (90, 1440, 990, 1540), fill=A(PEACH, kk), outline=A(ORANGE, kk), r=24, w=4)
        text(d, (W / 2, 1490), "Q gấp đôi → E gấp đôi", 58, DORANGE, alpha=kk)

# ---------------- canh 4: Bay (hai khung canh nhau) roi Chua noi duoc ----------------
def mini(d, cx, charged, a=1.0, k=1.0):
    y_t, y_r = 860, 700                                     # mat ban, mep duoi thuoc (2 cm = 160 px, cung ti le canh chinh)
    d.rectangle([cx - 215, y_t, cx + 215, y_t + 24], fill=A(WOOD, a), outline=A(NAVY, a), width=3)
    d.rectangle([cx - 200, y_r - 44, cx + 200, y_r], fill=A(ROD, a), outline=A(NAVY, a), width=3)
    if charged:
        for x in range(int(cx - 150), int(cx + 170), 100): text(d, (x, y_r - 22), "−", 56, NAVY, alpha=a)
    for j, x in enumerate((cx - 110, cx, cx + 110)):
        y = lerp(y_t - 9, y_r + 11, ease(k)) if charged else (y_t - 9)
        d.rectangle([x - 26, y - 9, x + 26, y + 9], fill=A(PAPER, a), outline=A(NAVY, a), width=3)

def s_bay(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 240, 1040, 1040), fill=WHITE, outline=DRED, w=6)
    pill(d, "BẪY", 305, 1.0, DRED)
    q = "“Gió kéo giấy lên”"; f = F(58); lw = tw(d, q, f); yy = 410
    text(d, (W / 2, yy), q, 58, DRED)
    ks = clamp((t - 1.0) / 0.4)
    if ks > 0:
        x0 = W / 2 - lw / 2 - 6; d.line([(x0, yy + 30), (x0 + (lw + 12) * ks, yy + 30 - 64 * ks)], fill=A(DRED, 0.8), width=5)
    for cx, lab, ch in ((290, "Chưa cọ", False), (790, "Đã cọ", True)):
        text(d, (cx, 560), lab, 60, INK)
        mini(d, cx, ch, k=clamp((t - 2.0) / 0.4))
    d.line([(540, 500), (540, 1000)], fill=LIGHT, width=4)
    text(d, (W / 2, 960), "cùng d = 2 cm", 56, INK)
    kv = appear(t, 3.0, 0.4)
    if kv > 0:
        card(d, (60, 1070, 1020, 1170), fill=A((236, 253, 243), kv), outline=A(GREEN, kv), r=24, w=4)
        text(d, (W / 2, 1120), "✓ Cọ rồi mới hút", 56, DGREEN, alpha=kv)
    k2 = appear(t, M[2] - 0.1, 0.45)
    if k2 > 0:
        y0 = 1200 + (1 - k2) * 30
        card(d, (40, y0, 1040, y0 + 370), fill=A(WHITE, k2), outline=A(NAVY, k2), w=6)
        pill(d, "CHƯA NÓI ĐƯỢC", y0 + 65, k2, NAVY)
        text(d, (W / 2, y0 + 220), "Lực bao nhiêu niutơn?", 62, INK, alpha=k2)

# ---------------- canh 5: THU NGHI (cau chot o khung: Q gap doi lan dau, d = 4 cm -> E = 56 250 V/m, tu suy) ----------------
def s_end(img, d, t, sc):
    M = sc["M"]; k = appear(t, 0.15, 0.4)
    card(d, (40, 230, 1040, 1570), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, "THỬ NGHĨ", 305, k, ORANGE)
    text(d, (W / 2, 470), "Điện tích gấp đôi lần đầu,", 62, INK, alpha=k)
    text(d, (W / 2, 570), "thước cách giấy 4 cm.", 62, INK, alpha=k)
    text(d, (W / 2, 690), "E tại giấy?", 66, DORANGE, alpha=k)
    bar(d, 900, t, 1.0, sc["T"] - 0.2, ORANGE, k)
    kh = appear(t, M[0] + 3.0, 0.5)
    if kh > 0:
        card(d, (90, 1080, 990, 1220), fill=A(PEACH, kh), outline=A(ORANGE, kh), r=24, w=4)
        text(d, (W / 2, 1150), "Lần đầu: 2 cm, 112 500 V/m", 58, DORANGE, alpha=kh)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    out = [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding")]
    out += [(do["t0"] + ts, "tick") for ts in STEPS[1:]]
    out += [(da["t0"] + 0.1, "ding"), (b["t0"] + 1.0, "buzz"), (e["t0"] + 0.15, "open")]
    return out

CLIP = dict(id="tn-l11-dien-truong-01", header="VẬT LÍ 11 · THÍ NGHIỆM", footer="Khái niệm điện trường · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Thước nhựa và giấy vụn", draw=s_hook, tail=0.3, caps=[
   ("Thước cọ tóc, cách giấy 2 cm.", 3.4),
   ("Dừng lại, tự đoán.", 6.0)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.6, caps=[
   ("Lần đầu: một mẩu bật lên.", 3.0),
   ("Cọ thêm, điện tích gấp đôi.", 3.4),
   ("Cọ thêm lần nữa: gấp ba.", 3.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=1.2, caps=[
   ("225 000 gấp đôi 112 500.", 3.8),
   ("Giấy nhiễm điện hưởng ứng, bị hút.", 3.8)]),
 dict(key="bay", title="Bẫy và giới hạn", draw=s_bay, tail=0.4, caps=[
   ("Bẫy thường gặp.", 2.5),
   ("Chỉ khác ở chỗ cọ.", 3.8),
   ("Mô phỏng chưa đo lực.", 4.0)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.6, caps=[
   ("Dừng lại, tự trả lời.", 6.8)]),
])
