#!/usr/bin/env python3
"""Sinh hình SVG cho CNCTM 1 – Bài 3 (Phôi và lượng dư), thay <!--FIGn--> trong theory.src.html → theory.html.
Dùng: python3 build_figs.py  (chạy lại an toàn: luôn đọc từ theory.src.html)
Mọi hình là sơ đồ nguyên lý tự vẽ, không theo tỉ lệ.
"""
import math
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
FONT = 'font-family="system-ui, sans-serif" font-size="13"'
RED = "#dc2626"
ORANGE = "#ea580c"
BLUE = "#0284c7"
SAND = "#d6b98c"
GREY = "#94a3b8"
DEFS = ('<defs><marker id="b3{p}-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
        'orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" stroke-width="1.6"/>'
        '</marker></defs>')


def fig(svg, cap):
    return f'<figure class="fig" data-tl="1">{svg}<figcaption>{cap}</figcaption></figure>'


def svg_open(w, h, label, p):
    return (f'<svg viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{label}" {FONT}>'
            + DEFS.format(p=p))


def t(x, y, s, extra=""):
    fs = "" if "font-size" in extra else ' font-size="12"'   # không lặp thuộc tính font-size
    return f'<text x="{x}" y="{y}" fill="currentColor"{fs}{extra}>{s}</text>'


# Hình 1: sơ đồ cán — hai trục quay ngược chiều, phôi dày vào, sản phẩm mỏng ra
def fig1():
    o = [svg_open(420, 250, "Sơ đồ nguyên lý cán kim loại", "f1")]
    cx, cu, cl, r = 210, 70, 180, 48
    # phôi: dày 105–145 bên trái, mỏng 118–132 bên phải; cung tiếp xúc theo trục cán
    xc = cx - math.sqrt(r * r - 35 * 35)  # chỗ trục chạm mặt phôi dày
    o.append(f'<path d="M20 105 L{xc:.1f} 105 A{r} {r} 0 0 0 {cx} 118 L400 118 L400 132 L{cx} 132 '
             f'A{r} {r} 0 0 0 {xc:.1f} 145 L20 145 Z" fill="{ORANGE}" fill-opacity=".25" stroke="{ORANGE}" stroke-width="2"/>')
    for cy in (cu, cl):
        o.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{GREY}" fill-opacity=".35" stroke="currentColor" stroke-width="2"/>')
        o.append(f'<circle cx="{cx}" cy="{cy}" r="4" fill="currentColor"/>')
    # chiều quay: trục trên ngược kim đồng hồ (đáy chạy sang phải), trục dưới thuận kim đồng hồ
    R = 58
    a = math.radians(30)
    x1, x2 = cx + R * math.sin(a), cx - R * math.sin(a)
    yu = cu - R * math.cos(a)
    yl = cl + R * math.cos(a)
    o.append(f'<path d="M{x1:.1f} {yu:.1f} A{R} {R} 0 0 0 {x2:.1f} {yu:.1f}" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#b3f1-ar)"/>')
    o.append(f'<path d="M{x1:.1f} {yl:.1f} A{R} {R} 0 0 1 {x2:.1f} {yl:.1f}" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#b3f1-ar)"/>')
    # nhãn, mỗi ý một dòng
    o.append(t(270, 60, "trục cán trên"))
    o.append(t(270, 200, "trục cán dưới"))
    o.append(t(20, 96, "phôi dày"))
    o.append(t(268, 110, "sản phẩm mỏng, dài"))
    o.append(f'<line x1="290" y1="152" x2="390" y2="152" stroke="currentColor" stroke-width="1.6" marker-end="url(#b3f1-ar)"/>')
    o.append(t(290, 170, "chiều cán"))
    o.append('</svg>')
    return fig("".join(o), "Hình 1. Cán: hai trục quay ngược chiều kéo phôi vào khe, phôi mỏng đi và dài ra (sơ đồ, không theo tỉ lệ).")


# Hình 2: rèn tự do và rèn khuôn hở
def fig2():
    o = [svg_open(420, 205, "Rèn tự do và rèn khuôn hở", "f2")]
    o.append('<text x="20" y="18" fill="currentColor" font-weight="700">Rèn tự do</text>')
    o.append('<text x="225" y="18" fill="currentColor" font-weight="700">Rèn khuôn hở</text>')
    # trái: búa – vật rèn – đe
    o.append('<line x1="75" y1="26" x2="75" y2="48" stroke="currentColor" stroke-width="1.8" marker-end="url(#b3f2-ar)"/>')
    o.append(f'<rect x="30" y="52" width="90" height="28" fill="{GREY}" fill-opacity=".45" stroke="currentColor" stroke-width="2"/>')
    o.append(f'<path d="M45 84 L105 84 Q115 103 105 122 L45 122 Q35 103 45 84 Z" fill="{ORANGE}" fill-opacity=".35" stroke="{ORANGE}" stroke-width="2"/>')
    o.append(f'<path d="M25 124 L125 124 L140 164 L10 164 Z" fill="{GREY}" fill-opacity=".45" stroke="currentColor" stroke-width="2"/>')
    o.append(t(128, 70, "búa"))
    o.append(t(122, 107, "vật rèn"))
    o.append(t(148, 152, "đe"))
    o.append(t(20, 190, "Mặt đe phẳng, kim loại tự do."))
    # phải: khuôn trên, khuôn dưới, vật rèn trong lòng khuôn, vành biên tràn ra mặt phân khuôn
    o.append(f'<path d="M225 46 L380 46 L380 96 L350 96 L350 71 L280 71 L280 96 L225 96 Z" fill="{GREY}" fill-opacity=".45" stroke="currentColor" stroke-width="2"/>')
    o.append(f'<path d="M225 104 L280 104 L280 129 L350 129 L350 104 L380 104 L380 154 L225 154 Z" fill="{GREY}" fill-opacity=".45" stroke="currentColor" stroke-width="2"/>')
    o.append(f'<path d="M280 71 L350 71 L350 97 L395 97 L395 103 L350 103 L350 129 L280 129 L280 103 L250 103 L250 97 L280 97 Z" fill="{ORANGE}" fill-opacity=".45" stroke="{ORANGE}" stroke-width="1.6"/>')
    o.append(t(225, 40, "khuôn trên"))
    o.append(t(225, 172, "khuôn dưới"))
    o.append('<line x1="395" y1="104" x2="395" y2="178" stroke="currentColor" stroke-width="1"/>')
    o.append(t(412, 192, "vành biên", ' text-anchor="end"'))
    o.append('</svg>')
    return fig("".join(o), "Hình 2. Rèn tự do chỉ có búa và đe; rèn khuôn ép kim loại đầy lòng khuôn, phần thừa tràn ra thành vành biên.")


# Hình 3: mặt cắt khuôn cát đúc bạc (ống lót)
def fig3():
    o = [svg_open(420, 205, "Mặt cắt khuôn cát", "f3")]
    S, OX, OY = 0.9, 20, 10  # thu nhỏ phần khuôn để chừa chỗ ký hiệu mặt phân khuôn hai đầu

    def M(x, y):
        return OX + S * x, OY + S * y

    o.append(f'<g transform="translate({OX} {OY}) scale({S})">')
    # hai hòm khuôn
    o.append(f'<rect x="20" y="30" width="260" height="80" fill="{SAND}" fill-opacity=".4" stroke="currentColor" stroke-width="2"/>')
    o.append(f'<rect x="20" y="110" width="260" height="80" fill="{SAND}" fill-opacity=".4" stroke="currentColor" stroke-width="2"/>')
    # kim loại: lòng khuôn (trừ lõi), rãnh dẫn, đậu rót, đậu ngót
    m = f'fill="{RED}" fill-opacity=".75" stroke="{RED}" stroke-width="1"'
    o.append(f'<rect x="90" y="80" width="50" height="60" {m}/>')
    o.append(f'<rect x="180" y="80" width="50" height="60" {m}/>')
    o.append(f'<rect x="45" y="30" width="12" height="82" {m}/>')
    o.append(f'<rect x="45" y="104" width="45" height="8" {m}/>')
    o.append(f'<rect x="200" y="30" width="22" height="50" {m}/>')
    # cốc rót
    o.append('<path d="M33 16 L69 16 L57 30 L45 30 Z" fill="none" stroke="currentColor" stroke-width="2"/>')
    # lõi cát (có gối lõi cắm vào cát hai hòm)
    o.append('<rect x="140" y="62" width="40" height="96" fill="#78716c" fill-opacity=".55" stroke="currentColor" stroke-width="1.6"/>')
    o.append('</g>')
    # mặt phân khuôn (nét đứt) + ký hiệu hai đầu: nét đậm ngắn theo mặt phân khuôn,
    # đường mảnh vuông góc có mũi tên hai đầu, T phía khuôn trên, D phía khuôn dưới
    _, yp = M(0, 110)
    xl, xr = M(20, 0)[0], M(280, 0)[0]
    o.append(f'<line x1="{xl - 6:.1f}" y1="{yp:.1f}" x2="{xr + 6:.1f}" y2="{yp:.1f}" stroke="currentColor" stroke-width="1.4" stroke-dasharray="6 4"/>')
    for xs, xt in ((xl - 16, xl - 28), (xr + 12, xr + 24)):
        o.append(f'<line x1="{xs - 9:.1f}" y1="{yp:.1f}" x2="{xs + 9:.1f}" y2="{yp:.1f}" stroke="currentColor" stroke-width="3"/>')
        o.append(f'<line x1="{xs:.1f}" y1="{yp - 18:.1f}" x2="{xs:.1f}" y2="{yp + 18:.1f}" stroke="currentColor" stroke-width="1" '
                 'marker-start="url(#b3f3-ar)" marker-end="url(#b3f3-ar)"/>')
        o.append(t(f"{xt:.1f}", f"{yp - 8:.1f}", "T", ' text-anchor="middle" font-weight="700"'))
        o.append(t(f"{xt:.1f}", f"{yp + 18:.1f}", "D", ' text-anchor="middle" font-weight="700"'))
    # nhãn bên phải + đường dẫn (toạ độ điểm chỉ theo hình gốc, quy đổi qua M)
    LX = xr + 36
    L = [(44, 222, 44, "đậu ngót"), (66, 280, 66, "hòm khuôn trên"), (84, 230, 92, "vật đúc (kim loại)"),
         (148, 180, 155, "lõi cát"), (176, 280, 176, "hòm khuôn dưới")]
    for ty, px, py, s in L:
        qx, qy = M(px, py)
        o.append(f'<line x1="{qx:.1f}" y1="{qy:.1f}" x2="{LX - 4:.1f}" y2="{ty - 4}" stroke="currentColor" stroke-width="1"/>')
        o.append(t(f"{LX:.1f}", ty, s))
    o.append(t(f"{LX:.1f}", f"{yp + 4:.1f}", "mặt phân khuôn"))
    cx, cy = M(69, 16)
    o.append(t(f"{cx + 6:.1f}", f"{cy + 8:.1f}", "đậu rót"))
    o.append('</svg>')
    return fig("".join(o), "Hình 3. Mặt cắt khuôn cát đúc một ống lót: kim loại rót qua đậu rót, điền đầy lòng khuôn quanh lõi cát; đậu ngót bù co ngót khi nguội.")


# Quy ước lồng phôi (skill de-thi-cnctm mục 3): chi tiết gạch 45°, lượng dư gạch lưới, đường bao phôi và
# chi tiết cùng một kiểu nét đậm; số lượng dư nhỏ, đặt ngoài đường gióng; mặt phân khuôn T/D; nhám chung √○ Rz 80.
SW = 2  # một bề rộng nét cho cả phôi và chi tiết


def hatch_defs(p):
    return (f'<defs><pattern id="b3{p}-h45" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
            '<line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" stroke-width="1"/></pattern>'
            f'<pattern id="b3{p}-hx" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
            '<line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-width=".8"/>'
            '<line x1="0" y1="0" x2="6" y2="0" stroke="currentColor" stroke-width=".8"/></pattern></defs>')


def ln(x1, y1, x2, y2, w=1, extra=""):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="currentColor" stroke-width="{w}"{extra}/>'


def dim(p, x1, y1, x2, y2):
    return ln(x1, y1, x2, y2, 1, f' marker-start="url(#b3{p}-ar)" marker-end="url(#b3{p}-ar)"')


def label_bg(x, y, s, w):
    """chữ nằm trên vùng gạch: nền ô che nét gạch (skill: gạch ngắt dưới chữ kích thước)"""
    return (f'<rect x="{x - w / 2}" y="{y - 12}" width="{w}" height="16" fill="var(--surface, #fff)"/>'
            + t(x, y, s, ' text-anchor="middle"'))


# Hình 4: lượng dư trung gian — mặt phẳng (một phía) và trục (đối xứng)
def fig4():
    o = [svg_open(440, 230, "Lượng dư trung gian mặt phẳng và trục", "f4"), hatch_defs("f4")]
    o.append('<text x="20" y="20" fill="currentColor" font-weight="700">Mặt phẳng: Z = a − b</text>')
    o.append('<text x="250" y="20" fill="currentColor" font-weight="700">Trục: 2Z = d₁ − d₂</text>')
    # trái: lớp lượng dư (gạch lưới) trên khối (gạch 45°)
    o.append(f'<rect x="60" y="60" width="110" height="25" fill="url(#b3f4-hx)" stroke="currentColor" stroke-width="{SW}"/>')
    o.append(f'<rect x="60" y="85" width="110" height="95" fill="url(#b3f4-h45)" stroke="currentColor" stroke-width="{SW}"/>')
    o.append(ln(45, 180, 225, 180, 1.6))
    o.append(ln(30, 60, 58, 60) + ln(30, 85, 58, 85) + dim("f4", 36, 60, 36, 85))
    o.append(t(22, 77, "Z", ' font-weight="700"'))
    for x, y, lab in ((190, 60, "a"), (212, 85, "b")):
        o.append(dim("f4", x, 178, x, y + 1))
        o.append(ln(172, y, x + 6, y))
        ym = (y + 180) / 2
        o.append(t(x - 4, ym, lab, f' text-anchor="middle" transform="rotate(-90 {x - 4} {ym})"'))
    o.append(t(30, 210, "a: trước bước · b: sau bước"))
    # phải: vành lượng dư (gạch lưới) quanh trục (gạch 45°)
    cx, cy, R, r = 340, 112, 70, 52
    ring = (f'M{cx - R},{cy} a{R},{R} 0 1,0 {2 * R},0 a{R},{R} 0 1,0 {-2 * R},0 Z '
            f'M{cx - r},{cy} a{r},{r} 0 1,0 {2 * r},0 a{r},{r} 0 1,0 {-2 * r},0 Z')
    o.append(f'<path d="{ring}" fill="url(#b3f4-hx)" fill-rule="evenodd" stroke="currentColor" stroke-width="{SW}"/>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#b3f4-h45)" stroke="currentColor" stroke-width="{SW}"/>')
    o.append(dim("f4", cx - r + 2, cy, cx + r - 2, cy))
    o.append(label_bg(cx, cy - 6, "d₂", 22))
    o.append(t(cx - R - 16, cy + 5, "Z", ' font-weight="700"'))
    o.append(t(cx + R + 6, cy + 5, "Z", ' font-weight="700"'))
    o.append(dim("f4", cx - R, 206, cx + R, 206))
    for x in (cx - R, cx + R):
        o.append(ln(x, cy, x, 212, .8))
    o.append(t(cx, 201, "d₁", ' text-anchor="middle"'))
    o.append('</svg>')
    return fig("".join(o), "Hình 4. Lượng dư Z của một bước (gạch lưới) phủ lên phần còn lại sau bước (gạch 45°). "
               "Mặt phẳng hớt một phía; trục hớt cả hai phía nên hiệu đường kính bằng 2Z.")


# Hình 5: lỗ tâm 60° ở đầu trục, mũi tâm máy tiện tì vào (mặt cắt)
def fig5():
    o = [svg_open(420, 210, "Lỗ tâm và mũi tâm", "f5")]
    k = math.tan(math.radians(30))
    ax, cy = 202, 120  # đỉnh côn 60°
    xp = 150 + (30 - 6) / k  # chỗ côn gặp lỗ dẫn r = 6
    # phôi trục (mặt cắt) trừ lỗ tâm
    o.append(f'<path d="M150 50 L400 50 L400 190 L150 190 L150 150 L{xp:.1f} {cy + 6} L215 {cy + 6} L215 {cy - 6} L{xp:.1f} {cy - 6} L150 90 Z" '
             f'fill="{GREY}" fill-opacity=".35" stroke="currentColor" stroke-width="2"/>')
    # mũi tâm: thân trụ + côn 60°, đầu cắt bằng tại x = 186
    xt = 186
    rt = (ax - xt) * k
    rb = (ax - 120) * k
    o.append(f'<path d="M40 {cy - rb:.1f} L120 {cy - rb:.1f} L{xt} {cy - rt:.1f} L{xt} {cy + rt:.1f} L120 {cy + rb:.1f} L40 {cy + rb:.1f} Z" '
             f'fill="{BLUE}" fill-opacity=".3" stroke="{BLUE}" stroke-width="2"/>')
    o.append(f'<line x1="20" y1="{cy}" x2="410" y2="{cy}" stroke="currentColor" stroke-width=".9" stroke-dasharray="10 3 2 3"/>')
    o.append(t(40, cy - rb - 8, "mũi tâm máy tiện"))
    o.append(t(300, 42, "đầu trục (mặt cắt)"))
    ys = cy - (ax - 180) * k
    o.append(f'<line x1="223" y1="92" x2="181" y2="{ys - 1:.1f}" stroke="currentColor" stroke-width="1"/>')
    o.append(t(226, 96, "lỗ tâm côn 60°"))
    o.append(t(226, 146, "lỗ dẫn nhỏ"))
    o.append(f'<line x1="224" y1="142" x2="212" y2="{cy + 6}" stroke="currentColor" stroke-width="1"/>')
    o.append('</svg>')
    return fig("".join(o), "Hình 5. Mũi tâm tì vào mặt côn 60° của lỗ tâm. Hai lỗ tâm ở hai đầu trục phải nằm trên cùng một đường tâm.")


# Hình 6: bản vẽ lồng phôi khối D (mặt cắt ngang) theo quy ước đề thi CNCTM — lượng dư vẽ phóng to
def fig6():
    o = [svg_open(440, 290, "Bản vẽ lồng phôi khối D", "f6"), hatch_defs("f6")]
    X0, Y0, W, H = 130, 60, 180, 184          # đường bao phôi
    xa, ya, wa = X0 + 16, Y0 + 22, 148        # chi tiết: trên 4 (22 px), dưới/bên 3 (16 px)
    blank = f'M{X0},{Y0} h{W} v{H} h{-W} Z M{xa},{ya} h{wa} v{wa} h{-wa} Z'
    o.append(f'<path d="{blank}" fill="url(#b3f6-hx)" fill-rule="evenodd" stroke="currentColor" stroke-width="{SW}"/>')
    o.append(f'<rect x="{xa}" y="{ya}" width="{wa}" height="{wa}" fill="url(#b3f6-h45)" stroke="currentColor" stroke-width="{SW}"/>')
    xr, yb = X0 + W, Y0 + H
    # lượng dư mặt trên 4, mặt dưới 3: gióng sang phải
    o.append(ln(xr + 2, Y0, xr + 34, Y0, .8) + ln(xa + wa + 2, ya, xr + 34, ya, .8))
    o.append(dim("f6", xr + 26, Y0 - 12, xr + 26, Y0) + dim("f6", xr + 26, ya + 12, xr + 26, ya))
    o.append(t(xr + 34, Y0 + 16, "4", ' font-size="11"'))
    o.append(ln(xa + wa + 2, ya + wa, xr + 34, ya + wa, .8) + ln(xr + 2, yb, xr + 34, yb, .8))
    o.append(dim("f6", xr + 26, ya + wa - 12, xr + 26, ya + wa) + dim("f6", xr + 26, yb + 12, xr + 26, yb))
    o.append(t(xr + 34, ya + wa + 12, "3", ' font-size="11"'))
    # lượng dư hai mặt bên 3: gióng xuống dưới
    for x1, x2 in ((X0, xa), (xa + wa, xr)):
        o.append(ln(x1, yb + 2, x1, yb + 26, .8) + ln(x2, ya + wa + 2, x2, yb + 26, .8))
        o.append(dim("f6", x1 - 12, yb + 20, x1, yb + 20) + dim("f6", x2 + 12, yb + 20, x2, yb + 20))
        o.append(t((x1 + x2) / 2, yb + 38, "3", ' text-anchor="middle" font-size="11"'))
    # kích thước bao phôi có dung sai
    o.append(ln(X0 - 2, Y0, X0 - 44, Y0, .8) + ln(X0 - 2, yb, X0 - 44, yb, .8) + dim("f6", X0 - 36, Y0, X0 - 36, yb))
    ym = (Y0 + yb) / 2
    o.append(t(X0 - 41, ym, "107 ± 0,8", f' text-anchor="middle" transform="rotate(-90 {X0 - 41} {ym})"'))
    o.append(ln(X0, Y0 - 2, X0, Y0 - 34, .8) + ln(xr, Y0 - 2, xr, Y0 - 34, .8) + dim("f6", X0, Y0 - 28, xr, Y0 - 28))
    o.append(t((X0 + xr) / 2, Y0 - 33, "106 ± 0,8", ' text-anchor="middle"'))
    # mặt phân khuôn ở mặt trên khi rót: nét đậm ngắn theo mặt, đường mảnh hai đầu mũi tên, T trên – D dưới
    px = X0 - 70
    o.append(ln(px - 9, Y0, px + 9, Y0, 3))
    o.append(dim("f6", px, Y0 - 20, px, Y0 + 20))
    o.append(t(px + 6, Y0 - 8, "T", ' font-size="11"') + t(px + 6, Y0 + 17, "D", ' font-size="11"'))
    # nhám chung của phôi: √○ Rz 80, không có phần trong ngoặc
    gx, gy = 330, 18
    o.append(f'<g transform="translate({gx} {gy})" stroke="currentColor" stroke-width="1.2" fill="none">'
             '<path d="M0,6 L5,14 L15,-4 H58" stroke-linejoin="round"/><circle cx="5" cy="8" r="2.6"/></g>')
    o.append(t(gx + 20, gy + 10, "Rz 80"))
    o.append('</svg>')
    return fig("".join(o), "Hình 6. Lồng phôi khối D (mặt cắt ngang): chi tiết gạch 45°, lượng dư gạch lưới, cùng một nét đậm. "
               "Mặt trên khi rót (ký hiệu T/D) lượng dư 4, các mặt khác 3. Chiều dài phôi 286 ± 0,8 không thấy trên mặt cắt này. "
               "Lượng dư vẽ phóng to để dễ đọc.")


# Hình 7: lồng phôi bích có cổ (mặt cắt qua trục và hai lỗ Ø11), vẽ theo tư thế rót: đế ở trên, cổ hướng xuống.
# Quy ước đề thi: mặt trên khi rót 4, lỗ lõi 4 mỗi phía, mặt gia công khác 3; lỗ Ø11 khoan từ đặc → gạch lưới.
def fig7():
    o = [svg_open(480, 270, "Bản vẽ lồng phôi bích có cổ", "f7"), hatch_defs("f7")]
    cx, k = 250, 1.6
    A3, A4 = 9, 12                               # lượng dư 3 và 4 mm, vẽ phóng to
    R140, R80, R50 = 70 * k, 40 * k, 25 * k      # bán kính chi tiết (px)
    yA = 92                                      # mặt đáy đế của chi tiết (mặt trên khi rót)
    yV = yA + 20 * k                             # mặt vai (không gia công)
    yB = yV + 30 * k                             # mặt đầu cổ
    Rp, rp = R140 + A3, R50 - A4                 # phôi: Ø146, lỗ Ø42
    yP, yQ = yA - A4, yB + A3                    # phôi: mặt trên, mặt đầu cổ
    hx, hw = 55 * k, 5.5 * k                     # lỗ Ø11 trên vòng Ø110
    for s in (1, -1):
        X = lambda d: cx + s * d
        blank = f"M{X(rp)},{yP} L{X(Rp)},{yP} L{X(Rp)},{yV} L{X(R80)},{yV} L{X(R80)},{yQ} L{X(rp)},{yQ} Z"
        part = f"M{X(R50)},{yA} L{X(R140)},{yA} L{X(R140)},{yV} L{X(R80)},{yV} L{X(R80)},{yB} L{X(R50)},{yB} Z"
        hole = (f"M{X(hx - hw)},{yA} L{X(hx + hw)},{yA} L{X(hx + hw)},{yV} L{X(hx - hw)},{yV} Z")
        # evenodd: phôi trừ chi tiết, cộng lại lỗ Ø11 → gạch lưới; chi tiết trừ lỗ → gạch 45° (không cần nền trắng)
        o.append(f'<path d="{blank} {part} {hole}" fill="url(#b3f7-hx)" fill-rule="evenodd" stroke="none"/>')
        o.append(f'<path d="{blank}" fill="none" stroke="currentColor" stroke-width="{SW}"/>')
        o.append(f'<path d="{part} {hole}" fill="url(#b3f7-h45)" fill-rule="evenodd" stroke="none"/>')
        o.append(f'<path d="{part}" fill="none" stroke="currentColor" stroke-width="{SW}"/>')
        o.append(ln(X(hx - hw), yA, X(hx - hw), yV, SW) + ln(X(hx + hw), yA, X(hx + hw), yV, SW))
    # đường tâm
    o.append(ln(cx, yP - 30, cx, yQ + 14, .8, ' stroke-dasharray="14 3 2 3"'))
    o.append(ln(cx + 88, yA - 6, cx + 88, yV + 6, .8, ' stroke-dasharray="8 2 2 2"')
             + ln(cx - 88, yA - 6, cx - 88, yV + 6, .8, ' stroke-dasharray="8 2 2 2"'))
    # Ø146 ± 0,8 phía trên
    o.append(ln(cx - Rp, yP - 2, cx - Rp, yP - 40, .8) + ln(cx + Rp, yP - 2, cx + Rp, yP - 40, .8)
             + dim("f7", cx - Rp, yP - 34, cx + Rp, yP - 34))
    o.append(t(cx + 40, yP - 39, "Ø146 ± 0,8", ' text-anchor="middle" font-size="15"'))
    # lượng dư lỗ 4 (mỗi phía), gióng lên ở nửa trái
    xl1, xl2 = cx - rp, cx - R50
    o.append(ln(xl1, yP - 2, xl1, yP - 22, .8) + ln(xl2, yA - 2, xl2, yP - 22, .8))
    o.append(dim("f7", xl1 + 12, yP - 16, xl1, yP - 16) + dim("f7", xl2 - 12, yP - 16, xl2, yP - 16))
    o.append(t((xl1 + xl2) / 2, yP - 20, "4", ' text-anchor="middle" font-size="14"'))
    # lượng dư mặt trên 4 và mặt đầu cổ 3: gióng sang phải
    xr = cx + Rp + 40
    o.append(ln(cx + Rp + 2, yP, xr, yP, .8) + ln(cx + R140 + 2, yA, xr, yA, .8))
    o.append(dim("f7", xr - 8, yP - 12, xr - 8, yP) + dim("f7", xr - 8, yA + 12, xr - 8, yA))
    o.append(t(xr + 4, yA - 2, "4", ' font-size="14"'))
    o.append(ln(cx + R80 + 2, yB, xr, yB, .8) + ln(cx + R80 + 2, yQ, xr, yQ, .8))
    o.append(dim("f7", xr - 8, yB - 12, xr - 8, yB) + dim("f7", xr - 8, yQ + 12, xr - 8, yQ))
    o.append(t(xr + 4, yQ + 2, "3", ' font-size="14"'))
    # lượng dư mặt trụ Ø140: 3, gióng xuống dưới vai
    xa, xb = cx + R140, cx + Rp
    o.append(ln(xa, yV + 2, xa, yV + 24, .8) + ln(xb, yV + 2, xb, yV + 24, .8))
    o.append(dim("f7", xa - 12, yV + 18, xa, yV + 18) + dim("f7", xb + 12, yV + 18, xb, yV + 18))
    o.append(t((xa + xb) / 2, yV + 34, "3", ' text-anchor="middle" font-size="14"'))
    # chiều cao 57 ± 0,5 và đế 24 ± 0,5: bên trái
    xL = cx - Rp
    o.append(ln(xL - 2, yP, xL - 72, yP, .8) + ln(xL - 2, yV, xL - 30, yV, .8) + ln(cx - R80 - 2, yQ, xL - 72, yQ, .8))
    o.append(dim("f7", xL - 22, yP, xL - 22, yV) + dim("f7", xL - 64, yP, xL - 64, yQ))
    m = (yP + yQ) / 2
    o.append(t(xL - 69, m, "57 ± 0,5", f' text-anchor="middle" font-size="14" transform="rotate(-90 {xL - 69} {m})"'))
    # 24 ± 0,5: đoạn kích thước ngắn hơn chữ → chữ ngang bên dưới, có đường dẫn
    o.append(ln(xL - 22, yV, xL - 22, yV + 14, .8) + t(xL - 57, yV + 26, "24 ± 0,5", ' font-size="14"'))
    # Ø42 ± 0,5 và Ø80 phía dưới
    o.append(ln(cx - rp, yQ + 2, cx - rp, yQ + 22, .8) + ln(cx + rp, yQ + 2, cx + rp, yQ + 22, .8)
             + dim("f7", cx - rp, yQ + 16, cx + rp, yQ + 16))
    o.append(t(cx - R80 - 6, yQ + 21, "Ø42 ± 0,5", ' text-anchor="end" font-size="14"')
             + ln(cx - R80 - 3, yQ + 16, cx - rp, yQ + 16, .8))
    o.append(ln(cx - R80, yQ + 2, cx - R80, yQ + 46, .8) + ln(cx + R80, yQ + 2, cx + R80, yQ + 46, .8)
             + dim("f7", cx - R80, yQ + 40, cx + R80, yQ + 40))
    o.append(t(cx, yQ + 36, "Ø80", ' text-anchor="middle" font-size="14"'))
    # mặt phân khuôn tại mặt đáy đế: T trên, D dưới
    px = cx + Rp + 72
    o.append(ln(px - 9, yP, px + 9, yP, 3) + dim("f7", px, yP - 20, px, yP + 20))
    o.append(t(px + 6, yP - 8, "T", ' font-size="14"') + t(px + 6, yP + 17, "D", ' font-size="14"'))
    # nhám chung của phôi
    gx, gy = 372, 196
    o.append(f'<g transform="translate({gx} {gy})" stroke="currentColor" stroke-width="1.2" fill="none">'
             '<path d="M0,6 L5,14 L15,-4 H58" stroke-linejoin="round"/><circle cx="5" cy="8" r="2.6"/></g>')
    o.append(t(gx + 20, gy + 10, "Rz 80", ' font-size="14"'))
    o.append('</svg>')
    svg = "".join(o).replace("<svg ", '<svg style="min-width:440px" ', 1)
    return fig('<div class="table-scroll">' + svg + '</div>', "Hình 7. Lồng phôi bích có cổ, mặt cắt qua trục và hai lỗ Ø11, vẽ theo tư thế rót (đế ở trên). "
               "Chi tiết gạch 45°; lượng dư và hai lỗ Ø11 khoan từ đặc gạch lưới; lỗ Ø50 đúc bằng lõi. "
               "Lượng dư vẽ phóng to để dễ đọc.")


src = (HERE / "theory.src.html").read_text(encoding="utf8")
for i, f in enumerate((fig1, fig2, fig3, fig4, fig5, fig6, fig7), 1):
    tag = f"<!--FIG{i}-->"
    assert src.count(tag) == 1, tag
    src = src.replace(tag, f())
(HERE / "theory.html").write_text(src, encoding="utf8")
print("đã ghi theory.html")
