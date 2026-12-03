# Clip: tn-l11-coulomb-03 - Hai qua cau tich dien treo chung mot diem, dat ra (nhom B vi_du, mo phong dung hinh, v2 3/12/2026)
# So lieu tu content/thi-nghiem/tn-l11-coulomb-03.json: m = 0,1 g (tham_so mac dinh), g = 10 m/s2, day dai bang nhau.
# KHONG dung so cua bai toan mau (90 do / 6 cm / 20 nC), buoc dien (60 do / 3 cm / 7,6 nC), Thu suc (0,4 g -> 40 nC),
#   Doi chieu (trai dau), Bay 2 (+6/-2 uC cham), Bay 3 (4 uC / 1 uC so sanh luc). Clip DINH TINH: khong ghi so goc, so q.
# Canh (v3): Du doan (K10: qua trai 2q nang 2m, qua phai q nang m: day nao lech nhieu hon? -> day PHAI: ngo nhan
#   'dien tich lon lech nhieu' chon sai) -> Tien hanh (tich dien, buong,
#   dat ra lech khong deu, do goc moi day voi phuong dung bang 2 cung rieng) -> Dap an (day qua nhe lech nhieu hon: F la cap
#   luc - phan luc doc duong noi hai qua, P phai gap doi; m1 sin a1 = m2 sin a2) -> Bay ("dien tich lon thi lech nhieu":
#   cung m 2q|q lech bang nhau; cung q, m|2m lech khac) + Chua noi duoc -> THU NGHI: hai qua giong het, cung m, 2q va q;
#   cho cham roi buong: goc lech so voi luc dau? (tu suy: cham chia deu 1,5q moi qua, tich 2,25 q^2 > 2 q^2 -> F lon hon
#   tai cung r -> goc lon hon mot chut; khong ve trong clip).
# Hinh vat li: F tren moi qua huong ra xa qua kia DOC DUONG NOI hai qua (khong nam ngang khi lech khong deu), P xuong.
from engine import *
import math as _m

M_G, G = 0.1, 10                                   # tham_so: m mac dinh 0,1 g ; g = 10 m/s2
def _kiem_so():
    import json, os
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l11-coulomb-03.json")))
    ts = {p["ky_hieu"]: p for p in k["tham_so"]}
    assert ts["m"]["mac_dinh"] == M_G and ts["g"]["gia_tri"] == G
_kiem_so()

DRED = (185, 28, 28); DORANGE = (176, 64, 8); DGREEN = (20, 83, 45); PEACH = (255, 237, 213)
BALL = (205, 210, 225); STR = (60, 66, 90)

def pill(d, s, y, a, color=NAVY, size=58, cx=W / 2):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, y - 40, cx + pw / 2, y + 40), fill=A(color, a), r=38)
    text(d, (cx, y), s, size, WHITE, alpha=a)

def bar(d, y, t, t0, t1, col, a=1.0):
    p = clamp((t - t0) / (t1 - t0))
    d.rounded_rectangle([110, y, 970, y + 110], radius=24, fill=A(LIGHT, a))
    if p < 1: d.rounded_rectangle([110, y, 110 + max(48, 860 * (1 - p)), y + 110], radius=24, fill=A(col, a))

def dashed(d, p1, p2, col, w=4, seg=18):
    L = _m.dist(p1, p2); n = int(L // seg)
    for i in range(0, n, 2):
        a, b = i / n, min(1, (i + 1) / n)
        d.line([lerp(p1[0], p2[0], a), lerp(p1[1], p2[1], a), lerp(p1[0], p2[0], b), lerp(p1[1], p2[1], b)], fill=col, width=w)

# ---------------- hinh: gia + hai qua (khung nguon 1080x1920) ----------------
PX, PY, L, R = 540, 330, 560, 48          # diem treo, chieu dai day (px), ban kinh qua
A0 = _m.degrees(_m.asin(R / L))            # chua tich dien: hai qua cham nhau, day lech nhe
ML, MR = 2, 1                              # v3: qua trai 2q nang 2m, qua phai q nang m (dap an: day PHAI lech nhieu hon)
A2 = 30.0                                  # qua phai (m, nhe): goc lech khi can bang (minh hoa, khong ghi so)
A1 = _m.degrees(_m.asin(MR * _m.sin(_m.radians(A2)) / ML))   # qua trai (2m): mL sin a1 = mR sin a2
AQ = 27.0                                  # ca doi xung (bay)

def pos(ang, side):                         # side = -1 trai, +1 phai
    a = _m.radians(ang)
    return PX + side * L * _m.sin(a), PY + L * _m.cos(a)

def stand(d):
    d.rectangle([PX - 260, PY - 26, PX + 260, PY - 8], fill=(120, 125, 140), outline=NAVY, width=3)
    d.ellipse([PX - 9, PY - 9, PX + 9, PY + 9], fill=NAVY)

def ball(d, x, y, lab=None, col=BALL, a=1.0):
    d.ellipse([x - R, y - R, x + R, y + R], fill=A(col, a), outline=A(NAVY, a), width=4)
    if lab: text(d, (x, y + 2), lab, 56, NAVY, alpha=a)

def rig(d, angL, angR, labL=None, labR=None, mass=("2m", "m"), a=1.0):
    stand(d)
    for ang, side, lab, ms in ((angL, -1, labL, mass[0] if mass else None), (angR, 1, labR, mass[1] if mass else None)):
        x, y = pos(ang, side)
        d.line([(PX, PY), (x, y)], fill=A(STR, a), width=4)
        ball(d, x, y, lab, a=a)
        if ms: text(d, (x, y + 90), ms, 58, INK, alpha=a)

def swing(t, t0, aq):                       # dat ra roi dao dong tat dan quanh aq
    u = t - t0
    if u <= 0: return A0
    return aq + (A0 - aq) * _m.exp(-1.6 * u) * _m.cos(5.0 * u)

def arcs(d, angL, angR, a=1.0, labs=("α₁", "α₂")):
    """Hai cung RIENG, moi cung tu phuong dung toi mot day (ban kinh khac nhau)."""
    dashed(d, (PX, PY), (PX, PY + 460), A(MUTED, a))
    for side, ang, lab, r in ((-1, angL, labs[0], 220), (1, angR, labs[1], 300)):
        a0, a1 = (90 - ang, 90) if side > 0 else (90, 90 + ang)   # PIL: goc do tu +x, chieu kim dong ho
        d.arc([PX - r, PY - r, PX + r, PY + r], a0, a1, fill=A(ORANGE, a), width=6)
        mid = _m.radians(ang / 2)
        tx = PX + side * (r + 62) * _m.sin(mid) + side * 18; ty = PY + (r + 62) * _m.cos(mid)
        text(d, (tx, ty), lab, 56, DORANGE, alpha=a)

PU = 200                                     # px cho P cua qua nhe (m); qua nang 2m: 2 PU
def f_px():
    """Do lon F (px, cung thang PU) tu can bang momen qua trai quanh diem treo; F doc duong noi hai qua."""
    x1, y1 = pos(A1, -1); x2, y2 = pos(A2, 1)
    ux, uy = (x1 - x2), (y1 - y2); n = _m.hypot(ux, uy); ux, uy = ux / n, uy / n      # tu qua phai sang qua trai
    rx, ry = x1 - PX, y1 - PY
    tg = rx * ML * PU                                                               # momen P trai (0, +ML*PU)
    tf = rx * uy - ry * ux                                                          # momen moi px F
    return -tg / tf, (ux, uy)
FPX, (UX, UY) = f_px()
assert FPX > 0                                   # luc day (huong ra xa qua kia)
# qua phai: P = MR*PU, F = -FPX*u ; momen quanh diem treo = 0
_x2, _y2 = pos(A2, 1); _rx, _ry = _x2 - PX, _y2 - PY
assert abs(_rx * MR * PU + (_rx * (-FPX * UY) - _ry * (-FPX * UX))) < 1e-6

def forces(d, k_f=1.0, k_p=0.0, a=1.0):
    x1, y1 = pos(A1, -1); x2, y2 = pos(A2, 1)
    for (x, y), sg in (((x1, y1), 1), ((x2, y2), -1)):
        if k_f > 0:
            fx, fy = sg * UX, sg * UY; L0 = FPX * k_f
            arrow(d, (x + fx * R, y + fy * R), (x + fx * (R + L0), y + fy * (R + L0)), A(RED, a), w=9, head=24)
            if k_f >= 1: text(d, (x + fx * (R + L0 / 2), y + fy * (R + L0 / 2) - 48), "F", 58, RED, alpha=a)
    if k_p > 0:
        for (x, y), Pv, side in (((x1, y1), ML * PU, -1), ((x2, y2), MR * PU, 1)):
            arrow(d, (x + side * 70, y + R), (x + side * 70, y + R + Pv * k_p), A(BLUE, a), w=9, head=24)
            if k_p >= 1: text(d, (x + side * 120, y + R + Pv - 30), "P", 58, BLUE, alpha=a)

# ---------------- canh 1: Du doan (K10: chi cau hoi + hinh) ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    k = appear(t, 0.3, 0.6)
    rig(d, A0, A0, a=max(k, 0.01))
    if k > 0: text(d, (W / 2, PY + L + 210), "Cùng cỡ, khác khối lượng", 56, INK, alpha=k)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1010 + (1 - a) * 40
    card(d, (50, y0, 1030, y0 + 560), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pill(d, "DỰ ĐOÁN", y0 + 62, a, PURPLE)
    for j, s in enumerate(("Quả trái 2q, nặng 2m.", "Quả phải q, nặng m.", "Dây nào lệch nhiều hơn?")):
        text(d, (W / 2, y0 + 170 + j * 85), s, 60, INK, alpha=a)
    bar(d, y0 + 430, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: Tien hanh ----------------
T_CH, T_GO, T_DO = 0.6, 1.4, 4.4             # hien dien tich, buong, do goc
def s_do(img, d, t, sc):
    kq = appear(t, T_CH, 0.4)
    aL, aR = swing(t, T_GO, A1), swing(t, T_GO, A2)
    rig(d, aL, aR, labL="2q" if kq > 0.5 else None, labR="q" if kq > 0.5 else None)
    if 0 < kq < 1:
        for side in (-1, 1):
            x, y = pos(A0, side); d.ellipse([x - R - 14, y - R - 14, x + R + 14, y + R + 14], outline=A(YELLOW, 1 - kq), width=8)
    ka = appear(t, T_DO, 0.5)
    if ka > 0: arcs(d, aL, aR, ka)
    kr = appear(t, T_DO + 2.6, 0.4)
    if kr > 0:
        card(d, (240, 1250, 840, 1360), fill=A(WHITE, kr), outline=A(NAVY, kr), w=4)
        text(d, (W / 2, 1305), "đo α₁ và α₂", 58, INK, alpha=kr)

# ---------------- canh 3: Dap an + rut ra ----------------
def s_dapan(img, d, t, sc):
    M = sc["M"]
    pill(d, "ĐÁP ÁN · dây quả nhẹ (phải)", 1395, 1.0, size=56)
    rig(d, A1, A2, "2q", "q")
    arcs(d, A1, A2, 1.0)
    kf = appear(t, 0.6, 1.2); kp = appear(t, 2.8, 1.2)
    forces(d, k_f=max(kf, 0.0), k_p=kp)
    kk = appear(t, M[1] + 2.6, 0.45)
    if kk > 0:
        card(d, (90, 1475, 990, 1570), fill=A(PEACH, kk), outline=A(ORANGE, kk), r=24, w=4)
        text(d, (W / 2, 1522), "Cùng F, quả nặng lệch ít", 58, DORANGE, alpha=kk)

# ---------------- canh 4: Bay (hai khung canh nhau) roi Chua noi duoc ----------------
def mini(d, cx, a1, a2, a=1.0):
    px, py, l, r0 = cx, 600, 300, 26
    d.rectangle([px - 140, py - 18, px + 140, py - 4], fill=(120, 125, 140))
    for side, ang in ((-1, a1), (1, a2)):
        x = px + side * l * _m.sin(_m.radians(ang)); y = py + l * _m.cos(_m.radians(ang))
        d.line([(px, py), (x, y)], fill=STR, width=4)
        d.ellipse([x - r0, y - r0, x + r0, y + r0], fill=BALL, outline=NAVY, width=3)

def s_bay(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 240, 1040, 1040), fill=WHITE, outline=DRED, w=6)
    pill(d, "BẪY", 305, 1.0, DRED)
    q = "“Điện tích lớn thì lệch nhiều”"; f = F(56); lw = tw(d, q, f); yy = 410
    text(d, (W / 2, yy), q, 56, DRED)
    ks = clamp((t - 1.0) / 0.4)
    if ks > 0:
        x0 = W / 2 - lw / 2 - 6; d.line([(x0, yy + 30), (x0 + (lw + 12) * ks, yy + 30 - 64 * ks)], fill=A(DRED, 0.8), width=5)
    d.line([(540, 480), (540, 1000)], fill=LIGHT, width=4)
    k1 = appear(t, 0.2, 0.4)
    a_n = _m.degrees(_m.asin(_m.sin(_m.radians(24)) / 2))
    for cx, a1, a2, l1, l2 in ((290, 24.0, 24.0, "2q · q", "cùng m"), (790, a_n, 24.0, "q · q", "2m · m")):
        text(d, (cx, 520), l1, 56, INK)
        mini(d, cx, a1, a2)
        text(d, (cx, 960), l2, 56, NAVY, alpha=k1)
    kv = appear(t, 3.3, 0.4)
    if kv > 0:
        card(d, (60, 1070, 1020, 1170), fill=A((236, 253, 243), kv), outline=A(GREEN, kv), r=24, w=4)
        text(d, (W / 2, 1120), "✓ Lệch nhiều do nhẹ hơn", 56, DGREEN, alpha=kv)
    k2 = appear(t, M[2] - 0.1, 0.45)
    if k2 > 0:
        y0 = 1200 + (1 - k2) * 30
        card(d, (40, y0, 1040, y0 + 370), fill=A(WHITE, k2), outline=A(NAVY, k2), w=6)
        pill(d, "CHƯA NÓI ĐƯỢC", y0 + 65, k2, NAVY)
        text(d, (W / 2, y0 + 220), "q bằng bao nhiêu nC?", 62, INK, alpha=k2)

# ---------------- canh 5: THU NGHI (cau chot o khung, v4: cung q, trai m / phai 3m -> day TRAI lech nhieu hon, tu suy) ----------------
def s_end(img, d, t, sc):
    M = sc["M"]; k = appear(t, 0.15, 0.4)
    card(d, (40, 230, 1040, 1570), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, "THỬ NGHĨ", 305, k, ORANGE)
    for j, s_ in enumerate(("Hai quả cùng điện tích q.", "Quả trái m, quả phải 3m.")):
        text(d, (W / 2, 460 + j * 100), s_, 60, INK, alpha=k)
    text(d, (W / 2, 690), "Dây nào lệch nhiều hơn?", 62, DORANGE, alpha=k)
    bar(d, 850, t, 1.0, sc["T"] - 0.2, ORANGE, k)
    if k > 0:                                         # hai qua (khong treo, khong lo goc) + dau ? nhap nhay
        for cx, q, m_ in ((250, "q", "m"), (830, "q", "3m")):
            d.ellipse([cx - 60, 1100 - 60, cx + 60, 1100 + 60], fill=BALL, outline=NAVY, width=4)
            text(d, (cx, 1102), q, 58, NAVY, alpha=k)
            text(d, (cx, 1220), m_, 58, INK, alpha=k)
        if int(t / 0.8) % 2 == 0:
            d.ellipse([W / 2 - 80, 1020, W / 2 + 80, 1180], fill=A(PEACH, k), outline=A(ORANGE, k), width=5)
            text(d, (W / 2, 1100), "?", 90, DORANGE, alpha=k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = sc["hook"], sc["do"], sc["dapan"], sc["bay"], sc["end"]
    out = [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding")]
    out += [(do["t0"] + T_GO, "tap")]
    out += [(da["t0"] + 0.1, "ding"), (b["t0"] + 1.0, "buzz"), (e["t0"] + 0.15, "open")]
    return out

CLIP = dict(id="tn-l11-coulomb-03", header="VẬT LÍ 11 · THÍ NGHIỆM", footer="Lực Coulomb · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Hai quả cầu treo chung điểm", draw=s_hook, tail=0.3, caps=[
   ("Dây cách điện, dài bằng nhau.", 3.4),
   ("Dừng lại, tự đoán.", 6.0)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.4, caps=[
   ("Tích điện cùng dấu rồi buông tay.", 4.0),
   ("Đo góc mỗi dây với phương đứng.", 3.8)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=1.2, caps=[
   ("Hai quả đẩy nhau cùng một lực F.", 3.8),
   ("P trái gấp đôi nên lệch ít hơn.", 3.8)]),
 dict(key="bay", title="Bẫy và giới hạn", draw=s_bay, tail=0.4, caps=[
   ("Bẫy thường gặp.", 2.5),
   ("Cùng m thì lệch bằng nhau.", 3.6),
   ("Cần đo thêm r và góc.", 4.0)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.6, caps=[
   ("Dừng lại, tự trả lời.", 6.8)]),
])
