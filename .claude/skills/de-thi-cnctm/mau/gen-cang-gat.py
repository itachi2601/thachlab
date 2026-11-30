# -*- coding: utf-8 -*-
"""Sinh 2 ban ve SVG (chi tiet + long phoi) cho de thi CNCTM2 de 04 - cang gat thep C45, phoi ren khuon.
Don vi mm, A4 ngang 297x210, ti le 1:1. Helper ve chung o helpers.py (tach tu nguon-de-3/gen.py).
Mat ngoai khong gia cong (Ø42, Ø28, than 16) co do nghieng ren 5 do, kich thuoc danh nghia do tai mat A."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from helpers import S, frame_title, yckt, general_rough, title, TK, TN, TM, TB, FS, OUT

# ---- hinh hoc (z huong len, tu mat day A) ----
X1, X2 = 80.0, 180.0          # tam lo Ø22 (dau lon) va lo Ø12 (dau nho), khoang tam 100
YS = 74.0                     # mat A tren mat cat (z = 0)
YP = 130.0                    # tam hinh chieu bang
RL, RN = 21.0, 14.0           # Ø42, Ø28 tai mat A
HL, HN, HT = 32.0, 20.0, 12.0 # cao dau lon, dau nho, day than
RH1, RH2 = 11.0, 6.0          # lo Ø22, Ø12
BT = 8.0                      # nua be rong than tai mat A (16)
KB, KT = 3.0, 13.8            # nua be rong rang then (6), day rang tinh tu tam (24,8 - 11)
CH, RF = 1.0, 3.0             # vat 1x45, ban kinh luon R3
TD = math.tan(math.radians(5))  # do nghieng ren 5 do
AL = 2.5                      # luong du mat A, B, C
MAT = "THÉP C45"


def Z(z):
    return YS - z


def rL(z): return RL - z * TD
def rN(z): return RN - z * TD
def bt(z): return BT - z * TD


def arc_pts(cx, cy, r, a0, a1, n=10):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)),
             cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]


def corner_fillet(p0, p1, p2, r, n=8):
    """bo tron goc tai p1 (giua doan p0-p1 va p1-p2) ban kinh r -> danh sach diem cung"""
    u1 = (p0[0] - p1[0], p0[1] - p1[1]); l1 = math.hypot(*u1); u1 = (u1[0] / l1, u1[1] / l1)
    u2 = (p2[0] - p1[0], p2[1] - p1[1]); l2 = math.hypot(*u2); u2 = (u2[0] / l2, u2[1] / l2)
    th = math.acos(max(-1, min(1, u1[0] * u2[0] + u1[1] * u2[1])))
    d = r / math.tan(th / 2)
    b = (u1[0] + u2[0], u1[1] + u2[1]); lb = math.hypot(*b); b = (b[0] / lb, b[1] / lb)
    c = (p1[0] + b[0] * r / math.sin(th / 2), p1[1] + b[1] * r / math.sin(th / 2))
    t1 = (p1[0] + u1[0] * d, p1[1] + u1[1] * d); t2 = (p1[0] + u2[0] * d, p1[1] + u2[1] * d)
    a1 = math.atan2(t1[1] - c[1], t1[0] - c[0]); a2 = math.atan2(t2[1] - c[1], t2[0] - c[0])
    da = (a2 - a1 + math.pi) % (2 * math.pi) - math.pi
    return [(c[0] + r * math.cos(a1 + da * i / n), c[1] + r * math.sin(a1 + da * i / n)) for i in range(n + 1)]


# ---------- mat cat A-A ----------
def section_regions(zb=0.0, ztL=HL, ztN=HN, h1=RH1, h2=RH2, c=CH):
    """vung vat lieu bi cat. h1/h2=None: lo dac (phoi)."""
    pLt, pLa = (X1 + rL(ztL), Z(ztL)), (X1 + rL(HT), Z(HT))
    pNa, pNt = (X2 - rN(HT), Z(HT)), (X2 - rN(ztN), Z(ztN))
    top = [pLt] + corner_fillet(pLt, pLa, pNa, RF) + corner_fillet(pLa, pNa, pNt, RF) + [pNt]
    regs = []
    if h1:
        regs.append([(X1 - rL(zb), Z(zb)), (X1 - h1 - c, Z(zb)), (X1 - h1, Z(zb + c)), (X1 - h1, Z(ztL - c)),
                     (X1 - h1 - c, Z(ztL)), (X1 - rL(ztL), Z(ztL))])
        mid = [(X1 + h1, Z(zb + c)), (X1 + h1 + c, Z(zb))]
    else:
        mid = [(X1 - rL(ztL), Z(ztL)), (X1 - rL(zb), Z(zb))]
    if h2:
        mid += [(X2 - h2 - c, Z(zb)), (X2 - h2, Z(zb + c)), (X2 - h2, Z(ztN - c)), (X2 - h2 - c, Z(ztN))]
    else:
        mid += [(X2 + rN(zb), Z(zb)), (X2 + rN(ztN), Z(ztN))]
    mid += top[::-1]
    if h1:
        mid += [(X1 + h1 + c, Z(ztL)), (X1 + h1, Z(ztL - c))]
    regs.append(mid)
    if h2:
        regs.append([(X2 + h2 + c, Z(zb)), (X2 + rN(zb), Z(zb)), (X2 + rN(ztN), Z(ztN)), (X2 + h2 + c, Z(ztN)),
                     (X2 + h2, Z(ztN - c)), (X2 + h2, Z(zb + c))])
    return regs


def section_hidden_edges(s, w):
    """canh nhin thay sau mat phang cat: nua sau cua lo, rang then o thanh sau lo Ø22"""
    for z in (0, HL):
        for a, b in ((X1 - RH1 - CH, X1 - KB), (X1 + KB, X1 + RH1 + CH)):
            s.line(a, Z(z), b, Z(z), w)
    for z in (CH, HL - CH):
        for a, b in ((X1 - RH1, X1 - KB), (X1 + KB, X1 + RH1)):
            s.line(a, Z(z), b, Z(z), w)
    for x in (X1 - KB, X1 + KB):
        s.line(x, Z(0), x, Z(HL), w)
    for z in (0, HN):
        s.line(X2 - RH2 - CH, Z(z), X2 + RH2 + CH, Z(z), w)
    for z in (CH, HN - CH):
        s.line(X2 - RH2, Z(z), X2 + RH2, Z(z), w)


def section_centers(s):
    s.center(X1, Z(-5), X1, Z(HL + 5))
    s.center(X2, Z(-5), X2, Z(HN + 5))


# ---------- hinh chieu bang (nhin tu tren) ----------
def plan_outline(s, w, zb=0.0, ztL=HL, ztN=HN):
    RLb, RNb, BTb = rL(zb), rN(zb), bt(zb)
    cl = math.sqrt((RLb + RF) ** 2 - (BTb + RF) ** 2)
    cn = math.sqrt((RNb + RF) ** 2 - (BTb + RF) ** 2)
    aL = math.degrees(math.atan2(BTb + RF, cl))
    aN = math.degrees(math.atan2(BTb + RF, cn))
    # duong bao day (rong nhat): cung tron day 2 dau, ngat cho than noi vao
    s.poly(arc_pts(X1, YP, RLb, aL, 360 - aL, 40), w, close=False)
    s.poly(arc_pts(X2, YP, RNb, 180 + aN, 540 - aN, 40), w, close=False)
    for sg in (-1, 1):
        s.line(X1 + cl, YP + sg * BTb, X2 - cn, YP + sg * BTb, w)
        cy = YP + sg * (BTb + RF)
        a_c = math.degrees(math.atan2(-sg * (BTb + RF), -cl))
        s.poly(arc_pts(X1 + cl, cy, RF, a_c, -90 * sg, 6), w, close=False)
        a_c = math.degrees(math.atan2(-sg * (BTb + RF), cn))
        s.poly(arc_pts(X2 - cn, cy, RF, -90 * sg, a_c, 6), w, close=False)
        # canh tren cua than (nghieng ren)
        y = YP + sg * bt(HT)
        s.line(X1 + math.sqrt(rL(HT) ** 2 - bt(HT) ** 2), y, X2 - math.sqrt(rN(HT) ** 2 - bt(HT) ** 2), y, w)
    # vong tron mat tren 2 dau
    s.circle(X1, YP, rL(ztL), w)
    s.circle(X2, YP, rN(ztN), w)


def keyed_arc(s, r, w):
    yk = YP - math.sqrt(r * r - KB * KB)
    s.add(f'<path d="M{X1 + KB:.2f},{yk:.2f} A{r},{r} 0 1 1 {X1 - KB:.2f},{yk:.2f}" stroke="#000" stroke-width="{w}" fill="none"/>')


def plan_holes(s, w):
    keyed_arc(s, RH1, w)
    keyed_arc(s, RH1 + CH, w)
    y_in = YP - math.sqrt(RH1 ** 2 - KB ** 2)
    for x in (X1 - KB, X1 + KB):
        s.line(x, y_in, x, YP - KT, w)
    s.line(X1 - KB, YP - KT, X1 + KB, YP - KT, w)
    s.circle(X2, YP, RH2, w)
    s.circle(X2, YP, RH2 + CH, w)


def plan_centers(s):
    s.center(X1 - RL - 5, YP, X2 + RN + 5, YP)
    s.center(X1, YP - RL - 4, X1, YP + RL + 4)
    s.center(X2, YP - RN - 4, X2, YP + RN + 4)


def cut_line(s):
    for xa, xb in ((X1 - RL - 13, X1 - RL - 6), (X2 + RN + 6, X2 + RN + 13)):
        s.line(xa, YP, xb, YP, 1.0)
        xo = (xa + xb) / 2
        s.line(xo, YP + 9, xo, YP + 0.5, TN)          # dau mui ten cham giua net cat
        s.arrow(xo, YP + 0.5, 0, -1, 3.2, 0.8)
        s.text(xo + (-3.5 if xo < X1 else 3.5), YP + 8, "A", 5)


def disc_hatch(s, cx, cy, r):
    s.path(f"M{cx + r},{cy} A{r},{r} 0 1 0 {cx - r},{cy} A{r},{r} 0 1 0 {cx + r},{cy} Z", 0, "url(#hx)")


def nomach_general(s, x, txt="", shelf=5):
    s.rough(x, 162, txt, shelf=shelf, nomach=True)
    xo = x + 14 + shelf
    s.text(xo, 161, "(", 7); s.text(xo + 8, 161, ")", 7)
    s.add(f'<path d="M{xo + 2.2},157.5 L{xo + 3.5},160 L{xo + 6.3},154.5" stroke="#000" stroke-width="{TN}" fill="none"/>')


# =================== BAN VE CHI TIET ===================
def ban_ve_chi_tiet(kl):
    s = S()
    frame_title(s, "CÀNG GẠT", MAT, "1:1", kl)
    title(s, (X1 + X2) / 2, 12, "A-A")
    for reg in section_regions():
        s.poly(reg, TK, "url(#h1)")
    section_hidden_edges(s, TK)
    section_centers(s)
    # --- kich thuoc mat cat (Ø42, Ø28 do tai mat A) ---
    s.hdim(X1 - RL, X1 + RL, 22, "Ø42", ext1=Z(0), ext2=Z(0))
    s.hdim(X2 - RN, X2 + RN, 22, "Ø28", ext1=Z(0), ext2=Z(0))
    s.vdim(Z(HL), Z(0), X1 - RL - 9, "32", ext1=X1 - rL(HL), ext2=X1 - RL)
    s.vdim(Z(HN), Z(0), X2 + RN + 9, "20", ext1=X2 + rN(HN), ext2=X2 + RN)
    s.vdim(Z(HT), Z(0), 150, "12", outside=True, tpos=Z(HT) - 9, keep=True)
    s.hdim(X1 - RH1, X1 + RH1, 84, "Ø22", ext1=Z(1.5), ext2=Z(1.5), tolr=("+0,021", "0"))
    s.hdim(X2 - RH2, X2 + RH2, 84, "Ø12", ext1=Z(1.5), ext2=Z(1.5), outside=True, tpos=X2 - RH2 - 14,
           tolr=("+0,018", "0"))
    # ten mat
    s.face_label(108, Z(-9), "A", 113, Z(0))
    s.face_label(X1 + RL + 10, Z(HL + 11), "B", X1 + rL(HL) - 3, Z(HL))
    s.face_label(X2 + RN + 10, Z(HN + 7), "C", X2 + rN(HN) - 3, Z(HN))
    # nham
    # mat dau B, C chi phay tho Rz 40, ghi thang tren mat (nham chung cua chi tiet ren la khong gia cong)
    s.rough(X1 - 15, Z(HL), "Rz 40")
    s.rough(X2 - 10, Z(HN), "Rz 40")
    s.rough_leader(X1 - RL + 5, Z(0), X1 - RL + 1, Z(-14), -1, "Ra 1,6")
    # --- hinh chieu bang ---
    plan_outline(s, TK)
    plan_holes(s, TK)
    plan_centers(s)
    cut_line(s)
    s.hdim(X1, X2, YP + RL + 9, "100±0,05", ext1=YP + RL + 4, ext2=YP + RN + 4)
    s.vdim(YP - BT, YP + BT, 140, "16", outside=True, tpos=YP + BT + 8, keep=True)
    s.hdim(X1 - KB, X1 + KB, YP - RL - 6, "6", ext1=YP - KT, ext2=YP - KT, outside=True,
           tpos=X1 + 15, tolr=("-0,012", "-0,042"))
    s.vdim(YP - KT, YP + RH1, X1 + 6.8, "24,8", tolr=("+0,1", "0"), mask=True)
    s.line(X1 + 3, YP - KT, X1 + 8.8, YP - KT, TN)
    a = math.radians(-45)
    s.rough_leader(X2 + RH2 * math.cos(a), YP + RH2 * math.sin(a), X2 + 20, YP - 22, 1, "Ra 1,6")
    s.rough_leader(X1 - KB, YP - KT + 1.5, X1 - 14, YP - 30, -1, "Ra 3,2")
    b = math.radians(135)
    s.rough_leader(X1 + RH1 * math.cos(b), YP + RH1 * math.sin(b), X1 - 28, YP + 24, -1, "Ra 0,8")
    nomach_general(s, 228)
    yckt(s, [
        "- Dung sai độ song song của đường tâm",
        "  lỗ Ø12 so với đường tâm lỗ Ø22",
        "  không quá 0,03.",
        "- Dung sai độ vuông góc của mặt A so",
        "  với đường tâm lỗ Ø22 không quá 0,02.",
        "- Mặt không gia công có độ nghiêng rèn 5°;",
        "  Ø42, Ø28 và 16 đo tại mặt A.",
        "- Các bán kính không ghi R3.",
        "- Vát mép hai đầu các lỗ 1x45°.",
    ], x=210, y=36)
    return s.svg()


# =================== BAN VE LONG PHOI ===================
def ban_ve_long_phoi(kl):
    s = S()
    frame_title(s, "CÀNG GẠT", MAT, "1:1", kl)
    title(s, (X1 + X2) / 2, 12, "A-A")
    zb, ztL, ztN = -AL, HL + AL, HN + AL
    breg = section_regions(zb, ztL, ztN, None, None, 0)
    for reg in breg:
        s.poly(reg, 0, "url(#hx)")
    for reg in section_regions():
        s.poly(reg, 0, "#fff"); s.poly(reg, TK, "url(#h1)")   # chi tiet gach 45, luong du gach luoi
    section_hidden_edges(s, TK)
    for reg in breg:
        s.poly(reg, TK)
    section_centers(s)
    # mat phan khuon tai mat day phoi: khuon tren (T) chua long khuon, khuon duoi (D) phang
    xp = X1 - RL - 14
    s.line(xp - 6, Z(zb), xp + 6, Z(zb), TB)
    s.line(xp, Z(zb) - 7, xp, Z(zb) + 7, TN)
    s.arrow(xp, Z(zb) - 7, 0, -1, 2.6); s.arrow(xp, Z(zb) + 7, 0, 1, 2.6)
    s.text(xp - 3.5, Z(zb) - 2.5, "T", 4.2)
    s.text(xp - 3.5, Z(zb) + 6, "D", 4.2)
    # kich thuoc phoi (duong kinh do tai mat day phoi)
    s.hdim(X1 - rL(zb), X1 + rL(zb), 22, "Ø42,4±0,5", ext1=Z(zb), ext2=Z(zb))
    s.hdim(X2 - rN(zb), X2 + rN(zb), 22, "Ø28,4±0,5", ext1=Z(zb), ext2=Z(zb))
    s.vdim(Z(ztN), Z(zb), X2 + RN + 9, "25±0,5", ext1=X2 + rN(ztN), ext2=X2 + rN(zb))
    s.vdim(Z(ztL), Z(zb), X1 - RL - 26, "37±0,5", ext1=X1 - rL(ztL), ext2=X1 - rL(zb))
    s.vdim(Z(HT), Z(zb), 140, "14,5±0,5", tpos=Z(HT) - 13, outside=True, keep=True)
    # luong du
    xl = X1 - RL - 6
    s.line(X1 - rL(HL), Z(HL), xl - 2, Z(HL), TN)
    s.vdim(Z(ztL), Z(HL), xl, "2,5", outside=True, tpos=Z(ztL) - 6)
    s.line(X1 - RL, Z(0), xl - 2, Z(0), TN)
    s.vdim(Z(0), Z(zb), xl, "2,5", outside=True, tpos=Z(zb) + 6)
    xr = X2 - RN - 6
    s.line(X2 - rN(HN), Z(HN), xr - 2, Z(HN), TN)
    s.line(X2 - rN(ztN), Z(ztN), xr - 2, Z(ztN), TN)
    s.vdim(Z(ztN), Z(HN), xr, "2,5", outside=True, tpos=Z(ztN) - 6)
    # goc nghieng ren 5 do o mat ngoai dau nho (ben phai)
    x0 = X2 + rN(zb)
    s.line(x0, Z(zb), x0, Z(ztN) - 4, TN)
    s.text(x0 + 1, Z(ztN) - 1, "5°", 3.2, anchor="start")
    # ten mat
    s.face_label(122, Z(zb - 9), "A", 127, Z(zb))
    s.face_label(X1 + RL + 10, Z(ztL + 11), "B", X1 + rL(ztL) - 3, Z(ztL))
    s.face_label(X2 - 2, Z(ztN + 7), "C", X2 + 4, Z(ztN))
    # --- hinh chieu bang phoi ---
    disc_hatch(s, X1, YP, RH1 + CH)
    disc_hatch(s, X2, YP, RH2 + CH)
    s.poly([(X1 - KB, YP - math.sqrt((RH1 + CH) ** 2 - KB ** 2)), (X1 - KB, YP - KT), (X1 + KB, YP - KT),
            (X1 + KB, YP - math.sqrt((RH1 + CH) ** 2 - KB ** 2))], 0, "url(#hx)")
    plan_outline(s, TK, zb, ztL, ztN)
    plan_holes(s, TK)
    plan_centers(s)
    cut_line(s)
    s.hdim(X1, X2, YP + RL + 9, "100±0,5", ext1=YP + RL + 4, ext2=YP + RN + 4)
    s.vdim(YP - bt(zb), YP + bt(zb), 140, "16,4±0,5", outside=True, tpos=YP + BT + 14, keep=True)
    general_rough(s, "Rz 80", x=240, paren=False, nomach=True)
    yckt(s, [
        "- Phôi rèn khuôn (dập nóng) trên máy ép",
        "  trục khuỷu; mặt phân khuôn tại mặt",
        "  đáy phôi (phía mặt A); cắt ba via sau rèn.",
        "- Độ nghiêng thoát khuôn 5°; các bán",
        "  kính không ghi R3.",
        "- Lỗ Ø22, Ø12 và rãnh then không rèn.",
        "- Phôi không nứt, gấp nếp, thiếu hụt;",
        "  thường hoá trước khi gia công.",
    ], x=210, y=36)
    return s.svg()


# ---------- khoi luong (tich phan theo z) ----------
def volume(zb, ztL, ztN, holes):
    cl = lambda z: math.sqrt(max(rL(z) ** 2 - bt(z) ** 2, 0))
    cn = lambda z: math.sqrt(max(rN(z) ** 2 - bt(z) ** 2, 0))
    v, dz = 0.0, 0.02
    z = zb + dz / 2
    while z < ztL:
        a = math.pi * rL(z) ** 2
        if holes:
            a -= math.pi * RH1 ** 2 + 2 * KB * (KT - RH1)
        if z < ztN:
            a += math.pi * rN(z) ** 2 - (math.pi * RH2 ** 2 if holes else 0)
        if z < HT:
            a += ((X2 - X1) - cl(z) - cn(z)) * 2 * bt(z)
        v += a * dz
        z += dz
    return v


if __name__ == "__main__":
    rho = 7.85e-6
    vp = volume(0, HL, HN, True); vb = volume(-AL, HL + AL, HN + AL, False)
    klp, klb = vp * rho, vb * rho
    print(f"V chi tiet {vp:.0f} mm3 -> {klp:.3f} kg; V phoi {vb:.0f} mm3 -> {klb:.3f} kg")
    f = lambda k: f"{k:.2f}".replace(".", ",") + " Kg"
    for name, fn, k in (("ban-ve-chi-tiet", ban_ve_chi_tiet, klp), ("ban-ve-long-phoi", ban_ve_long_phoi, klb)):
        svg = fn(f(k))
        open(os.path.join(OUT, name + ".svg"), "w").write(svg)
        open(os.path.join(OUT, name + ".html"), "w").write(
            f'<!doctype html><html><head><meta charset="utf-8"><title>{name}</title>'
            '<style>@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0}'
            'svg{display:block;width:297mm;height:210mm}</style></head><body>' + svg + '</body></html>')
    print("ok")
