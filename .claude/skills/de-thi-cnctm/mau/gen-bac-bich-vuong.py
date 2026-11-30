# -*- coding: utf-8 -*-
"""De 04 CNCTM2 - BAC CO BICH VUONG, thep C45 duc. 2 ban ve SVG (chi tiet + long phoi), A4 ngang 1:1."""
import math, os
from helpers import *

# ---- hinh hoc chi tiet ----
xA, xB = 160.0, 175.0        # mat dau bich A, mat vai B (bich day 15)
xC = xA + 65.0               # mat dau than C (tong dai 65)
y0 = 82.0
HS, RC = 40.0, 8.0           # bich vuong 80x80, goc R8 (khong gia cong)
RE = (HS - RC) * math.sqrt(2) + RC   # ban kinh toi dinh goc theo duong cheo = 53,25
R_S, R_H, R_G = 25.0, 16.0, 24.0     # Ø50k6, Ø32H7, day ranh 3x1
RCB, DCB = 21.0, 8.0                 # lo bac Ø42 sau 8 (phia mat A)
PH, R_BH = 30.0, 5.5                 # 4 lo Ø11 tren hinh vuong 60x60
RP = PH * math.sqrt(2)               # tam lo tren duong cheo = 42,43
CH = 1.0
CX, CY = 80.0, 82.0
AL = 3.0
MAT = "THÉP C45"
NAME = "BẠC CÓ BÍCH VUÔNG"
U = 1 / math.sqrt(2)


def part_regions(sign):
    Y = lambda r: y0 + sign * r
    return [
        [(xA, Y(RP + R_BH)), (xA, Y(RE)), (xB, Y(RE)), (xB, Y(RP + R_BH))],
        [(xA, Y(RP - R_BH)), (xA, Y(RCB + CH)), (xA + CH, Y(RCB)), (xA + DCB, Y(RCB)),
         (xA + DCB, Y(R_H)), (xC - CH, Y(R_H)), (xC, Y(R_H + CH)), (xC, Y(R_S - CH)),
         (xC - CH, Y(R_S)), (xB + 3, Y(R_S)), (xB + 3, Y(R_G)), (xB, Y(R_G)), (xB, Y(RP - R_BH))],
    ]


def draw_part_section(s, w=TK, hatch="url(#h1)", white=False):
    for sg in (-1, 1):
        for reg in part_regions(sg):
            if white:
                s.poly(reg, 0, "#fff")
            s.poly(reg, w, hatch)
    # 2 mat dau: canh lo bac / lo nhin thay sau mat cat
    s.line(xA, y0 - RCB - CH, xA, y0 + RCB + CH, w)
    s.line(xA + CH, y0 - RCB, xA + CH, y0 + RCB, w)
    s.line(xA + DCB, y0 - RCB, xA + DCB, y0 + RCB, w)
    s.line(xC, y0 - R_H - CH, xC, y0 + R_H + CH, w)
    s.line(xC - CH, y0 - R_H, xC - CH, y0 + R_H, w)
    # lo Ø11 cat mat A va mat B
    for sg in (-1, 1):
        for xx in (xA, xB):
            s.line(xx, y0 + sg * (RP - R_BH), xx, y0 + sg * (RP + R_BH), w)
    s.center(xA - 6, y0, xC + 6, y0)
    for sg in (-1, 1):
        s.center(xA - 3, y0 + sg * RP, xB + 3, y0 + sg * RP)


def square_d(h=HS, r=RC):
    x0, x1, y_0, y_1 = CX - h, CX + h, CY - h, CY + h
    return (f"M{x0 + r},{y_0} L{x1 - r},{y_0} A{r},{r} 0 0 1 {x1},{y_0 + r} L{x1},{y_1 - r} "
            f"A{r},{r} 0 0 1 {x1 - r},{y_1} L{x0 + r},{y_1} A{r},{r} 0 0 1 {x0},{y_1 - r} "
            f"L{x0},{y_0 + r} A{r},{r} 0 0 1 {x0 + r},{y_0} Z")


def holes():
    return [(CX + i * PH, CY + j * PH) for i in (-1, 1) for j in (-1, 1)]


def draw_circ_view(s, w=TK, square=True):
    if square:
        s.path(square_d(), w)
    s.circle(CX, CY, R_S, w); s.circle(CX, CY, R_S - CH, w)
    s.circle(CX, CY, R_H + CH, w); s.circle(CX, CY, R_H, w)
    for hx, hy in holes():
        s.circle(hx, hy, R_BH, w)
        s.center(hx - R_BH - 2.5, hy, hx + R_BH + 2.5, hy)
        s.center(hx, hy - R_BH - 2.5, hx, hy + R_BH + 2.5)
    s.center(CX - HS - 3, CY, CX + HS + 3, CY)
    s.center(CX, CY - HS - 3, CX, CY + HS + 3)


def cut_line(s):
    # mat cat theo duong cheo qua 2 lo (goc tren-trai -> duoi-phai), mui ten huong len-phai
    for sg in (-1, 1):
        a = (CX + sg * 61 * U, CY + sg * 61 * U)
        b = (CX + sg * 68 * U, CY + sg * 68 * U)
        m = (CX + sg * 64.5 * U, CY + sg * 64.5 * U)
        s.line(a[0], a[1], b[0], b[1], 1.0)
        # than mui ten nam phia ngoai, dau mui ten cham giua net cat
        e = (m[0] - 9 * U, m[1] + 9 * U)
        t = (m[0] - 0.5 * U, m[1] + 0.5 * U)
        s.line(e[0], e[1], t[0], t[1], TN)
        s.arrow(t[0], t[1], 1, -1, 3.2, 0.8)
        c = (m[0] - 5 * U + sg * 4.5 * U, m[1] + 5 * U + sg * 4.5 * U)
        s.text(c[0], c[1] + 1.8, "A", 5)


# =================== BAN VE CHI TIET ===================
def ban_ve_chi_tiet(kl):
    s = S()
    frame_title(s, NAME, MAT, "1:1", kl)
    draw_circ_view(s)
    cut_line(s)
    # 80 x 80
    s.hdim(CX - HS, CX + HS, CY + HS + 16, "□80", ext1=CY + HS, ext2=CY + HS)
    # 60 x 60 (khoang cach tam lo)
    s.hdim(CX - PH, CX + PH, CY + HS + 8, "60", ext1=CY + PH + R_BH + 2.5, ext2=CY + PH + R_BH + 2.5)
    s.vdim(CY - PH, CY + PH, CX + HS + 10, "60", ext1=CX + PH + R_BH + 2.5, ext2=CX + PH + R_BH + 2.5)
    # 4 lo Ø11
    hx, hy = CX + PH, CY - PH
    b = math.radians(-60)                       # duong dan nghieng 60 do, huong vao tam lo
    q = (hx + R_BH * math.cos(b), hy + R_BH * math.sin(b))
    qe = (q[0] + 16 * math.cos(b), q[1] + 16 * math.sin(b))
    s.line(q[0], q[1], qe[0], qe[1]); s.arrow(q[0], q[1], q[0] - qe[0], q[1] - qe[1])
    s.line(qe[0], qe[1], qe[0] - 27, qe[1])
    s.text(qe[0] - 13.5, qe[1] - 0.9, "4 lỗ Ø11")
    # R8 goc duoi-trai
    gc = (CX - HS + RC, CY + HS - RC)
    b = math.radians(120)                       # duong dan nghieng 60 do, qua tam cung
    p = (gc[0] + RC * math.cos(b), gc[1] + RC * math.sin(b))
    pe = (p[0] + 9 * math.cos(b), p[1] + 9 * math.sin(b))
    s.line(p[0], p[1], pe[0], pe[1]); s.arrow(p[0], p[1], -math.cos(b), -math.sin(b))
    s.line(pe[0], pe[1], pe[0] - 8, pe[1])
    s.text(pe[0] - 4, pe[1] - 0.9, "R8")

    # --- mat cat A-A ---
    draw_part_section(s)
    title(s, (xA + xC) / 2, 15, "A-A")
    s.vdim(y0 - RCB, y0 + RCB, xA - 11, "Ø42", ext1=xA, ext2=xA, tpos=y0 + 12)
    s.hdim(xA, xA + DCB, y0 - 8, "8", outside=True, tpos=xA - 5)
    s.hdim(xA, xB, y0 + RE + 9, "15", ext1=y0 + RE, ext2=y0 + RE, outside=True, tpos=xA - 6)
    s.hdim(xA, xC, y0 + RE + 19, "65", ext1=y0 + RE, ext2=y0 + R_S)
    # ranh 3x1
    gx = lean60(xB + 1.5, y0 + R_G + 0.5, xB + 7, y0 + R_S + 6)     # duong dan nghieng 60 do
    s.line(xB + 1.5, y0 + R_G + 0.5, gx, y0 + R_S + 6)
    s.arrow(xB + 1.5, y0 + R_G + 0.5, xB + 1.5 - gx, -(R_S + 5.5 - R_G))
    s.line(gx, y0 + R_S + 6, gx + 9, y0 + R_S + 6)
    s.text(gx + 4.5, y0 + R_S + 5.1, "3x1")
    # Ø32 H7, Ø50 k6
    s.vdim(y0 - R_H, y0 + R_H, xC + 10, "Ø32", ext1=xC, ext2=xC, tolr=("+0,025", "0"))
    s.vdim(y0 - R_S, y0 + R_S, xC + 24, "Ø50", ext1=xC, ext2=xC, tpos=y0 + 9, tolr=("+0,018", "+0,002"))
    # ten mat
    s.face_label(xA - 6, y0 + RCB + 12, "A", xA, y0 + RCB + 6)
    s.face_label(xB + 11, y0 - R_S - 7, "B", xB, y0 - R_S - 3)
    s.face_label(xC + 7, y0 + R_S + 14, "C", xC, y0 + R_S - 4)
    # nham
    # mat dau A, C chi khoa tho: theo nham chung Rz 40
    s.rough_leader(xB, y0 + RE - 5, xB + 6, y0 + RE + 4, 1, "Ra 1,6")        # mat vai B (nua duoi; nua tren vuong ten A-A)
    s.rough(xC + 4, y0 - R_S, "Ra 1,6")                                    # Ø50: tren duong giong cua Ø50
    s.rough(xA + 40, y0 + R_H, "Ra 0,8")                                    # lo Ø32: tren mat lo
    s.rough_leader(xA + 4, y0 + RCB, xA + 14, y0 + R_H - 1.5, 1, "Ra 3,2")    # lo bac Ø42 (mat hep 8)
    general_rough(s, "Rz 40")
    yckt(s, [
        "- Dung sai độ đồng tâm của mặt trụ ngoài Ø50 so với",
        "  đường tâm lỗ Ø32 không quá 0,02.",
        "- Dung sai độ vuông góc của mặt vai B so với đường tâm",
        "  lỗ Ø32 không quá 0,02.",
        "- Bốn mặt bên của bích vuông 80x80 không gia công.",
        "- Vát các cạnh không ghi 1x45°.",
    ], y=150)
    return s.svg()


# =================== BAN VE LONG PHOI ===================
AT = 4.0                                         # luong du mat tren A (nhu de 1-2)
pA, pB, pC = xA - AT, xB + AL, xC + AL
rS, rH, rCB = R_S + AL, R_H - AL, RCB - AL      # Ø56, Ø26, Ø36
xF = xA + DCB - AL                               # day lo bac phoi


def ban_ve_long_phoi(kl):
    s = S()
    frame_title(s, NAME, MAT, "1:1", kl)
    r = 3.0

    def blank_path(sign):
        Y = lambda rr: y0 + sign * rr
        sw, sw2 = (1, 0) if sign < 0 else (0, 1)
        return (f"M{pA},{Y(rCB)} L{pA},{Y(RE - r)} A{r},{r} 0 0 {sw} {pA + r},{Y(RE)} "
                f"L{pB - r},{Y(RE)} A{r},{r} 0 0 {sw} {pB},{Y(RE - r)} "
                f"L{pB},{Y(rS + r)} A{r},{r} 0 0 {sw2} {pB + r},{Y(rS)} "
                f"L{pC - r},{Y(rS)} A{r},{r} 0 0 {sw} {pC},{Y(rS - r)} L{pC},{Y(rH)} "
                f"L{xF},{Y(rH)} L{xF},{Y(rCB)} Z")
    for sg in (-1, 1):
        s.path(blank_path(sg), 0, "url(#hx)")
    # lo Ø11 khong duc: to luoi luon vung lo (vat lieu phoi)
    draw_part_section(s, TN, "url(#h1)", white=True)   # chi tiet gach 45, luong du gach luoi
    for sg in (-1, 1):
        s.path(blank_path(sg), TB)
    for xx, rr in ((pA, rCB), (xF, rCB), (pC, rH)):
        s.line(xx, y0 - rr, xx, y0 + rr, TB)
    title(s, (xA + xC) / 2, 15, "A-A")
    # mat phan khuon T/D tai mat dau bich phoi
    yy = y0 - RE - 12
    parting(s, pA, yy)
    # kich thuoc phoi
    s.vdim(y0 - rCB, y0 + rCB, pA - 10, "Ø36±0,5", ext1=pA, ext2=pA, tpos=y0 + 14)
    s.hdim(pA, xF, y0 - 7, f"{xF - pA:.0f}±0,5", outside=True, tpos=xF + 7)
    s.hdim(pA, pB, y0 + RE + 9, f"{pB - pA:.0f}±0,5", ext1=y0 + RE, ext2=y0 + RE, outside=True, tpos=pA - 12)
    s.hdim(pA, pC, y0 + RE + 19, f"{pC - pA:.0f}±0,5", ext1=y0 + RE, ext2=y0 + rS)
    s.vdim(y0 - rH, y0 + rH, pC + 15, "Ø26±0,5", ext1=pC, ext2=pC)
    s.vdim(y0 - rS, y0 + rS, pC + 28, "Ø56±0,5", ext1=pC, ext2=pC, tpos=y0 + 12)
    # luong du 3
    yt = y0 - RE - 5
    s.line(xA, y0 - RE + 1, xA, yt - 2, TN)
    s.hdim(pA, xA, yt, "4", outside=True, tpos=xA + 5, keep=True)
    s.line(xB, y0 - RE + 1, xB, yt - 2, TN); s.line(pB, y0 - RE + r, pB, yt - 2, TN)
    s.hdim(xB, pB, yt, "3", outside=True, tpos=pB + 5)
    yb = y0 + rS + 8
    s.line(xC, y0 + R_S + 1, xC, yb + 2, TN); s.line(pC, y0 + rS - 3, pC, yb + 2, TN)
    s.hdim(xC, pC, yb, "3", outside=True, tpos=xC - 5)
    xs = xC - 14
    s.vdim(y0 - rS, y0 - R_S, xs, "3", outside=True, tpos=y0 - rS - 5)
    xh = xC - 14
    s.vdim(y0 + rH, y0 + R_H, xh, "3", outside=True, tpos=y0 + rH - 5)
    xc = xA + 4
    s.vdim(y0 - RCB, y0 - rCB, xc, "3", outside=True, tpos=y0 - RCB - 6, keep=True)
    # luong du day lo bac (mat A+8 -> xF), nua duoi
    s.line(xF, y0 + rCB, xF, y0 + 22, TN); s.line(xA + DCB, y0 + RCB, xA + DCB, y0 + 22, TN)
    s.hdim(xF, xA + DCB, y0 + 20, "3", outside=True)
    s.face_label(pB + 12, y0 + RE + 3, "B", pB, y0 + rS + 10)
    s.face_label(pC + 9, y0 + rS + 16, "C", pC, y0 + rS - 6)
    s.face_label(pA - 6, y0 - RE + 22, "A", pA, y0 - RE + 14)

    # --- hinh chieu phoi (nhin tu phia C) ---
    def ring(r1, r2):
        s.path(f"M{CX + r1},{CY} A{r1},{r1} 0 1 0 {CX - r1},{CY} A{r1},{r1} 0 1 0 {CX + r1},{CY} Z "
               f"M{CX + r2},{CY} A{r2},{r2} 0 1 0 {CX - r2},{CY} A{r2},{r2} 0 1 0 {CX + r2},{CY} Z",
               0, "url(#hx)", "evenodd")
    ring(rS, R_S); ring(R_H, rH)
    for hx, hy in holes():
        s.circle(hx, hy, R_BH, 0, "url(#hx)")
    draw_circ_view(s, TM, square=False)
    s.path(square_d(), TB)
    s.circle(CX, CY, rS, TB); s.circle(CX, CY, rH, TB)
    cut_line(s)
    s.hdim(CX - HS, CX + HS, CY + HS + 10, "□80±0,8", ext1=CY + HS, ext2=CY + HS)
    general_rough(s, "Rz 80", x=240, nomach=True)
    yckt(s, [
        "- Phôi đúc trong khuôn cát, làm khuôn bằng máy;",
        "  lỗ Ø26 và lỗ bậc Ø36 đúc bằng lõi.",
        "- Phôi sau khi đúc không khuyết tật, rỗ khí, nứt, cong vênh;",
        "  được ủ (thường hoá) trước khi gia công.",
        "- Bốn mặt bên bích vuông giữ nguyên bề mặt đúc.",
        "- 4 lỗ Ø11 và rãnh 3x1 không đúc. Bán kính không ghi R3.",
    ], y=150)
    return s.svg()


def volumes():
    asq = (2 * HS) ** 2 - (4 - math.pi) * RC ** 2
    pi = math.pi
    part = (asq * 15 - pi * RCB ** 2 * DCB - pi * R_H ** 2 * (15 - DCB) - 4 * pi * R_BH ** 2 * 15
            + pi * (R_S ** 2 - R_H ** 2) * (xC - xB) - pi * (R_S ** 2 - R_G ** 2) * 3)
    blank = (asq * (pB - pA) - pi * rCB ** 2 * (xF - pA) - pi * rH ** 2 * (pB - xF)
             + pi * (rS ** 2 - rH ** 2) * (pC - pB))
    return part * 7.85e-6, blank * 7.85e-6


def wrap(svg, title):
    return (f'<!doctype html><html><head><meta charset="utf-8"><title>{title}</title>'
            '<style>@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0}'
            'svg{display:block;width:297mm;height:210mm}</style></head><body>' + svg + '</body></html>')


if __name__ == "__main__":
    mp, mb = volumes()
    fmt = lambda m: f"{m:.2f}".replace(".", ",") + " Kg"
    print("KL chi tiet", mp, "phoi", mb)
    for name, fn, m in (("ban-ve-chi-tiet", ban_ve_chi_tiet, mp), ("ban-ve-long-phoi", ban_ve_long_phoi, mb)):
        svg = fn(fmt(m))
        open(os.path.join(OUT, name + ".svg"), "w").write(svg)
        open(os.path.join(OUT, name + ".html"), "w").write(wrap(svg, name))
